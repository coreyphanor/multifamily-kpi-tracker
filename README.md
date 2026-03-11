# 🏢 Multifamily KPI Tracker

Live portfolio dashboard for 14 Jacksonville, FL multifamily properties.  
Built for team-wide real-time data sharing via Vercel + Vercel KV.

---

## 🚀 Deploy in 5 Steps

### 1 — Push to GitHub

```bash
# In this folder:
git init
git add .
git commit -m "Initial deploy — Multifamily KPI Tracker"
git remote add origin https://github.com/YOUR_USERNAME/multifamily-kpi-tracker.git
git push -u origin main
```

### 2 — Import to Vercel

1. Go to **vercel.com** → **Add New Project**
2. Import your GitHub repo `multifamily-kpi-tracker`
3. Framework Preset: **Other**
4. Root Directory: leave as `/`
5. Click **Deploy** — your site will be live in ~60 seconds

### 3 — Add Vercel KV (Team-Shared Database)

This is what makes data sync across your whole team instead of staying local to each browser.

1. In your Vercel project dashboard → **Storage** tab
2. Click **Create Database** → choose **KV (Redis)**
3. Name it `multifamily-kv` → click **Create**
4. Click **Connect to Project** → select your project → **Connect**
5. Vercel automatically adds these env vars to your project:
   - `KV_URL`
   - `KV_REST_API_URL`
   - `KV_REST_API_TOKEN`
   - `KV_REST_API_READ_ONLY_TOKEN`

### 4 — Redeploy

After connecting KV, trigger a fresh deploy:
- Vercel dashboard → **Deployments** → **Redeploy** (top deployment)

### 5 — Share the Link

Your team URL will be something like:
```
https://multifamily-kpi-tracker.vercel.app
```

Share this with your team. Everyone who opens it sees and edits the **same live data**.

---

## 📁 Project Structure

```
multifamily-kpi-tracker/
├── public/
│   └── index.html        ← Full dashboard UI
├── api/
│   └── data.js           ← Serverless API (Vercel KV)
├── vercel.json           ← Routing config
├── package.json          ← Dependencies
└── README.md
```

---

## 🔑 How the Data Works

| Without KV (offline mode) | With KV connected |
|---|---|
| Data saved in browser only | Data saved in cloud |
| No team sharing | Full team sync |
| Lost if browser cleared | Persists forever |
| Still fully functional | Real-time updates |

The dashboard **automatically detects** if KV is connected. If not, it shows a toast and falls back to localStorage so you're never locked out.

---

## 📊 AppFolio Export

Click **Export All** on the Overview tab to download:
- `appfolio-rent-collection.csv` — import to AppFolio charges
- `appfolio-delinquencies.csv` — collections module
- `appfolio-renewals.csv` — lease tracking
- `appfolio-rent-roll.csv` — property inventory
- `multifamily-kpi-full-backup.json` — full backup

---

## 🏘️ Properties (14 Communities · 661 Units)

| Property | Units | Weekly Tracking |
|---|---|---|
| Ashley Lofts | 18 | |
| Huntington Forest | 64 | |
| McDuff Landings | 12 | |
| Morgan's Walk Townhomes | 56 | |
| Nineteen-24 | 11 | |
| The Grand Oaks | 131 | ✅ |
| The Haven at Parkside | 64 | |
| The Herschel | 20 | |
| The Villas at Jax Beach | 87 | |
| The Villas at Willowbranch | 9 | |
| Tidewater at Atlantic Beach | 120 | ✅ |
| Vernon Terrace | 27 | |
| Verus Square | 10 | |
| Yellow Pine Townhomes | 32 | |

---

## 💡 Future Upgrades (ask Claude)

- [ ] Simple PIN/password login per user
- [ ] Email alerts for delinquencies over $X
- [ ] Weekly summary email to ownership
- [ ] Lease expiration calendar view
- [ ] AppFolio webhook integration
- [ ] Mobile-optimized PWA (add to home screen)
