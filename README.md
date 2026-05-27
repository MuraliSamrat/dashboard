# IT Sales Dashboard 📊

A production-quality sales analytics dashboard built with **React + Vite + Recharts + Tailwind CSS**.

## ⚡ Run locally in 3 steps

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open your browser at http://localhost:5173
```

## 🚀 Deploy to Vercel (free, public URL)

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel   # install once
npm run build           # build the app
vercel                  # deploy — follow the prompts, get a live URL
```

### Option B — GitHub + Vercel UI
1. Push this folder to a GitHub repo
2. Go to https://vercel.com → "Add New Project"
3. Select your repo → click **Deploy**
4. Vercel auto-detects Vite. No config needed.
5. Get a live URL like `your-app.vercel.app` ✅

## 📁 Project structure

```
sales-dashboard/
├── src/
│   ├── data/
│   │   └── salesData.js          ← CSV embedded as JS constant
│   ├── utils/
│   │   └── dataUtils.js          ← CSV parsing + aggregation helpers
│   ├── hooks/
│   │   └── useSalesData.js       ← central data hook
│   ├── components/
│   │   ├── charts/
│   │   │   ├── RevenueAreaChart.jsx
│   │   │   ├── TargetVsActualChart.jsx
│   │   │   ├── RepBarChart.jsx
│   │   │   └── CategoryDonut.jsx
│   │   └── ui/
│   │       ├── KpiCard.jsx
│   │       ├── SectionCard.jsx
│   │       └── InsightsPanel.jsx
│   ├── App.jsx                   ← main dashboard layout
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🔄 Using your own CSV

1. Open `src/data/salesData.js`
2. Replace the CSV string with your own data
3. Make sure your columns include: `month`, `revenue`, `target`, `sales_rep`, `deals_closed`, `category`
