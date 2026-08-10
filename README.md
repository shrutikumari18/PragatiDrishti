# PragatiDrishti

PragatiDrishti is a civic-tech web application for public infrastructure transparency. It brings citizen reporting, RTI support, fund tracking, contractor updates, government dashboards and AI-style audit alerts into one role-based interface.

## Why This Project Matters

Public infrastructure projects often lose trust when citizens cannot see progress, budgets, complaints or responsible stakeholders clearly. PragatiDrishti explores how a digital dashboard can make project status, fund flow and citizen feedback easier to track.

## Features

- Role-based flows for citizens, authorities, contractors and admins.
- Citizen dashboards for nearby projects, issue reporting, RTI complaints and budget voting.
- Authority dashboards for project monitoring, fund tracking, RTI responses and contractor management.
- Admin views for reports, user management, system analytics and AI alerts.
- Contractor dashboard and leaderboard for accountability.
- Multilingual structure through translation constants.
- Accessibility widget and public guest feedback flow.
- Reusable dashboard components for KPI cards, charts, tables, progress bars and alerts.

## Tech Stack

- React
- Vite
- JavaScript
- React Router
- CSS Modules and custom CSS
- Context API
- ESLint

## Project Structure

```text
src/
  components/       reusable UI, dashboard, report, map and RTI components
  context/          auth, language and data context providers
  constants/        roles, routes, dummy data, translations, states and districts
  pages/            citizen, authority, admin, contractor, landing and public pages
  routes/           protected and public route wrappers
  utils/            helpers for roles and currency formatting
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Resume Highlights

- Designed a multi-role civic-tech product with dashboards for citizens, authorities, contractors and admins.
- Implemented reusable React components for reports, RTI workflows, fund tracking and analytics-style views.
- Built a scalable frontend structure using routing, context providers, constants and modular page organization.
