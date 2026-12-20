# FixFlow

A lightweight issue tracker built with React, Vite, Tailwind CSS, Express and Mongoose. Phase 1 uses six in-memory issues. Refreshing resets changes.

## Run locally

Use Node.js 24 and npm from the repository root.

```sh
npm install
npm run dev
```

Open http://localhost:5173 or http://localhost:5173/dashboard. Vite proxies /api to Express at http://localhost:5001. Check http://localhost:5173/api/health for server and database status.

MongoDB is optional for this phase. Copy server/.env.example to server/.env, replace MONGODB_URI with your Atlas connection string for the fix-flow database and restart development.

Run `npm run build` to produce client/dist. In Phase 2 replace the in-memory operations in client/src/services/issueService.js with Fetch calls to the issue API.
