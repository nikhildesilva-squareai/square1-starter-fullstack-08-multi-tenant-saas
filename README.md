# Multi-tenant SaaS — Square 1 AI starter

**Part of [Square 1 AI](https://square1-tutor.vercel.app) · Full Stack Development · Project 8.**

🛠️ **Full-stack project.** This repo provides the project scaffold, function stubs, and contract tests. Read the full brief on Square 1 for guidance.

MIT licensed — fork it, build on it, put it in your portfolio.

---

# P08 — Multi-tenant SaaS

Build a multi-tenant SaaS application using Next.js and Supabase with Row-Level Security (RLS) for tenant isolation.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Structure

```
src/
  lib/
    supabase.js    — Supabase client configuration
    tenants.js     — Tenant creation, retrieval, and switching
    invites.js     — Invitation system for tenant onboarding
    roles.js       — Role-based access control (RBAC)
  app/
    page.js        — SaaS dashboard page
tests/
  tenants.test.js  — Tenant management tests
  invites.test.js  — Invitation system tests
  roles.test.js    — RBAC tests
```
