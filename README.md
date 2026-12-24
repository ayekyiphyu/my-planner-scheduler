# 2027 Calendar Planner — Next.js + NestJS + PayPay Monorepo

A production-ready full-stack monorepo for selling the **2027 Calendar Planner (iOS / GoodNotes & Printable Edition)** in Japan using **PayPay**, **Upstash Redis** (ephemeral order storage with 48h TTL—no permanent customer database), and **Resend** email delivery.

## Repository Architecture

```text
planner-2027-storefront/
├── apps/
│   ├── web/                  # Next.js 15 (App Router + TypeScript + Tailwind CSS)
│   │   ├── src/app/          # Catalog, Checkout, Order Success, 2027 Planner Demo, Tokushoho
│   │   └── src/lib/          # Typed API client & 2027 JP Holidays helper
│   └── api/                  # NestJS 11 (TypeScript)
│       └── src/modules/
│           ├── products/     # Typed 2027 Planner SKU catalog
│           ├── orders/       # Ephemeral Upstash Redis order storage (TTL 48h)
│           ├── payments/     # PayPay OPA QR/Web Cashier + Webhook verification
│           └── notifications/# Resend email dispatcher (Customer & Merchant)
└── packages/
    └── shared/               # End-to-end TypeScript DTOs, Product types & 2027 JP Holidays
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   - Copy `apps/api/.env.example` to `apps/api/.env`
   - Copy `apps/web/.env.example` to `apps/web/.env.local`

3. **Run both Frontend (Next.js) and Backend (NestJS) concurrently:**
   ```bash
   npm run dev
   ```
   - **Next.js Storefront & 2027 Planner Demo:** `http://localhost:3000`
   - **NestJS API Server:** `http://localhost:4000/api`

## Deployment Guide
- **Frontend (`apps/web`):** Deploy directly to **Vercel** (set Root Directory to `apps/web` and `NEXT_PUBLIC_API_URL` to your NestJS URL).
- **Backend (`apps/api`):** Deploy to **Railway**, **Render**, **Fly.io**, or **AWS ECS/Cloud Run** (NestJS runs as a persistent Node server so PayPay webhooks and Redis connections execute reliably without serverless cold-start timeouts).


### Demo Image 

<img width="1440" height="1000" alt="screenshot" src="https://github.com/user-attachments/assets/c5b8ad8e-ecc8-4ab8-940f-e2ee0f6de228" />



