# Quantum Asset Management

[![CI](https://github.com/NizamChy/quantum-asset-management-client/actions/workflows/ci.yml/badge.svg)](https://github.com/NizamChy/quantum-asset-management-client/actions/workflows/ci.yml)

A web app for tracking company assets. Employees request laptops, furniture and supplies, and HR approves the requests and keeps the stock right.

**[Live site](https://quantum-asset.web.app)** · **[Server repository](https://github.com/NizamChy/quantum-asset-management-server)**

## Features

**For employees**

- Search assets and filter them by type and availability. The choices stay in the URL.
- Request an asset, follow its status and cancel while it is still waiting.
- Sign up and sign in with email or Google, and reset a forgotten password.

**For HR and admins**

- Add, edit and delete assets.
- Approve or reject requests, and mark assets as returned. The available count follows.
- See all employees, and give or take away the admin role.

Admin pages are hidden from other users, and the server checks every request as well.

## Tech stack

| Area    | Tools                                           |
| ------- | ----------------------------------------------- |
| UI      | React 18, TypeScript, Tailwind CSS, Radix UI    |
| Routing | React Router 7, with each page loaded on demand |
| Data    | TanStack Query                                  |
| Forms   | React Hook Form, Zod                            |
| Auth    | Firebase Authentication                         |
| Quality | Vitest, ESLint, Prettier                        |
| Hosting | Firebase Hosting                                |

## Getting started

You need Node.js 22.

```bash
git clone https://github.com/NizamChy/quantum-asset-management-client.git
cd quantum-asset-management-client
npm install
npm run dev
```

Open `http://localhost:5173`. No configuration is needed, because the site uses the live API by default.

To use a [local server](https://github.com/NizamChy/quantum-asset-management-server) instead, create `.env.local`:

```bash
VITE_API_URL=http://localhost:5000
```

## Scripts

| Command                | Description                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start the development server         |
| `npm run build`        | Check types and build for production |
| `npm test`             | Run the tests                        |
| `npm run lint`         | Check code with ESLint               |
| `npm run format:check` | Check formatting with Prettier       |

## Deployment

```bash
npm run build
firebase deploy --only hosting
```
