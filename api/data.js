// api/data.js — Vercel Serverless Function + Vercel KV
// Handles all dashboard data: rent, delinquency, renewals, notes, activity log

import { kv } from '@vercel/kv';

const KEYS = {
  rent: 'mf:rent_entries',
  delinq: 'mf:delinq_entries',
  renewals: 'mf:renewal_entries',
  notes: 'mf:property_notes',
  activity: 'mf:activity_log',
};

export default async function handler(req, res) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { type } = req.query;

  if (!type || !KEYS[type]) {
    return res.status(400).json({ error: 'Invalid type. Use: rent, delinq, renewals, notes, activity' });
  }

  const key = KEYS[type];

  try {
    // ── GET all records ──────────────────────────────────────────
    if (req.method === 'GET') {
      const data = await kv.get(key);
      return res.status(200).json({ data: data ?? (type === 'notes' ? {} : []) });
    }

    // ── POST add a record ────────────────────────────────────────
    if (req.method === 'POST') {
      const body = req.body;
      if (type === 'notes') {
        // Notes is an object keyed by property name
        const current = (await kv.get(key)) ?? {};
        const propName = body.property;
        if (!propName) return res.status(400).json({ error: 'property name required' });
        if (!current[propName]) current[propName] = [];
        current[propName].push({
          text: body.text,
          time: new Date().toLocaleString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric',
            hour: 'numeric', minute: '2-digit'
          }),
          author: body.author || 'Team'
        });
        await kv.set(key, current);
        return res.status(200).json({ data: current });
      } else {
        // Arrays (rent, delinq, renewals, activity)
        const current = (await kv.get(key)) ?? [];
        const entry = { ...body, id: Date.now(), createdAt: new Date().toISOString() };
        // Activity log: keep last 100, prepend
        if (type === 'activity') {
          const updated = [entry, ...current].slice(0, 100);
          await kv.set(key, updated);
          return res.status(200).json({ data: updated });
        }
        current.push(entry);
        await kv.set(key, current);
        return res.status(200).json({ data: current, entry });
      }
    }

    // ── PUT update a record ──────────────────────────────────────
    if (req.method === 'PUT') {
      const { id, updates } = req.body;
      if (!id) return res.status(400).json({ error: 'id required' });
      const current = (await kv.get(key)) ?? [];
      const idx = current.findIndex(e => e.id === id);
      if (idx === -1) return res.status(404).json({ error: 'Record not found' });
      current[idx] = { ...current[idx], ...updates, updatedAt: new Date().toISOString() };
      await kv.set(key, current);
      return res.status(200).json({ data: current });
    }

    // ── DELETE a record ──────────────────────────────────────────
    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: 'id required' });
      const current = (await kv.get(key)) ?? [];
      const updated = current.filter(e => e.id !== id);
      await kv.set(key, updated);
      return res.status(200).json({ data: updated });
    }

    return res.status(405).json({ error: 'Method not allowed' });

  } catch (err) {
    console.error('[KV Error]', err);
    return res.status(500).json({ error: 'Server error', detail: err.message });
  }
}
