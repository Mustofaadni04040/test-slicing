# Dashboard & Blog Analytics App

This project is an implementation of a **Dashboard, Auth, and Blog Page** built with React, featuring:

- Blog listing with pagination
- Dashboard analytics chart
- Analytics data grouped by month
- UI slicing based on the provided design

---

## 🚀 Tech Stack

- **React + Vite**
- **TypeScript**
- **Tailwind CSS**
- **Recharts** (for charts)
- **Redux Toolkit + Persist** (state management)
- **Fetch API**

---

## 📦 Features

### Blog

- Blog list (grid & list view)
- Pagination
- Category and tag section
- Responsive layout

### Dashboard

- Statistic cards
- Analytics timeline chart
- Period filter (Month / Year / Adv)
- Analytics data grouped by month

---

## 📊 Analytics Data

Analytics uses **Time Series (Daily)** data:

- Closing price (`4. close`)
- Daily data aggregated into **monthly averages**
- Displayed using an **Area Chart**

---

## ⚙️ Installation

```bash
npm install
```

## ▶️ Run Project

```bash
npm run dev
```

## 📝 Notes

<ul>
<li>
Data fetching is handled directly inside components (no thunks)
</li>
<li>
Global state is managed using Redux Persist
</li>

</ui>
