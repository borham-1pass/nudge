# Nudge — Partner Dashboard Tasks

> **Goal:** Build `apps/dashboard` — the web SaaS app where business owners manage their Nudge account.
> Separate Next.js 14 app (Option B). Runs at `app.nudge.sa` (locally on port `3001`).
> Arabic RTL, dark theme, connects to `services/api` on port `4000`.

---

## Legend
- `[ ]` Not started
- `[x]` Done
- `[~]` In progress

---

## Phase 0 — Project Scaffold

- [x] Create `apps/dashboard` Next.js 14 app (App Router, TypeScript)
- [x] Configure Tailwind CSS + `postcss.config.js`
- [x] Configure `tsconfig.json` with `@/*` alias
- [x] Add `IBM_Plex_Sans_Arabic` from `next/font/google`
- [x] Set up RTL direction, dark theme CSS variables in `globals.css`
- [x] Create `.env.local` with `NEXT_PUBLIC_API_URL`
- [x] Register app in root `turbo.json` + `package.json` dev scripts
- [x] Add `next.config.js` (no i18n, images domains)

---

## Phase 1 — Auth

- [x] `lib/api.ts` — fetch wrapper: auto-attach JWT from localStorage, handle 401 logout
- [x] `lib/auth.ts` — `getSession()`, `saveSession()`, `clearSession()`, `useSession()` hook
- [x] `(auth)/login/page.tsx` — Phone input (+966 prefix), request OTP via `POST /auth/otp/send`
- [x] `(auth)/login/OtpStep.tsx` — 6-digit OTP boxes, auto-submit, 60s resend timer → `POST /auth/otp/verify`
- [x] `(auth)/layout.tsx` — centered card layout, nudge logo, gradient background
- [x] Auth redirect middleware (`middleware.ts`) — unauthenticated → `/login`, authenticated → `/`
- [x] `hooks/useAuth.ts` — session state, logout helper

---

## Phase 2 — Dashboard Shell (Layout)

- [x] `(dashboard)/layout.tsx` — wraps all dashboard pages, renders Sidebar + Topbar
- [x] `components/layout/Sidebar.tsx`
  - Nudge logo + tenant business name
  - Nav links: Overview, Bookings, Clients, Services, Staff, Memberships, Reports, Settings
  - Active state highlight, Arabic labels + icons
  - Collapse to icon-only on mobile
- [x] `components/layout/Topbar.tsx`
  - Page title (dynamic per route)
  - Notification bell
  - User avatar + dropdown (profile, logout)
  - Mobile hamburger
- [x] `components/layout/MobileDrawer.tsx` — slide-in sidebar for mobile
- [x] `components/ui/` — shared primitives:
  - `Button.tsx` (primary, ghost, danger variants)
  - `Badge.tsx` (status colors: confirmed, pending, cancelled, etc.)
  - `Card.tsx`
  - `Input.tsx`
  - `Modal.tsx`
  - `Spinner.tsx`
  - `EmptyState.tsx`
  - `Pagination.tsx`

---

## Phase 3 — Overview / Home Page

- [x] `(dashboard)/page.tsx` — Dashboard home
- [x] `components/dashboard/StatsRow.tsx`
  - Today's bookings count
  - Today's revenue (SAR)
  - Active memberships
  - New clients this month
- [x] `components/dashboard/RevenueChart.tsx` — 7-day revenue bar chart (Recharts)
- [x] `components/dashboard/TodayBookings.tsx` — scrollable list of today's bookings with status badges
- [x] `components/dashboard/QuickActions.tsx` — "New Booking", "Add Client", "View Calendar" buttons
- [x] `hooks/useDashboard.ts` — fetches stats from `GET /reports/overview` (or assembled from multiple endpoints)

---

## Phase 4 — Bookings Management

- [x] `(dashboard)/bookings/page.tsx`
  - Toggle between **List view** and **Calendar view**
  - Date picker filter, status filter, staff filter
  - Pagination
- [x] `components/bookings/BookingTable.tsx`
  - Columns: Time, Client, Service, Staff, Status, Amount, Actions
  - Row actions: Check-in, Complete, Cancel
  - Status badge colors
- [x] `components/bookings/BookingCalendar.tsx`
  - Week view with time slots
  - Click slot → create booking modal
  - Drag-to-reschedule (stretch goal)
- [x] `components/bookings/CreateBookingModal.tsx`
  - Select client (searchable)
  - Select service
  - Select staff (optional)
  - Pick date/time
  - Apply discount code
  - Preview total (subtotal + 15% VAT)
  - Submit → `POST /bookings`
- [x] `(dashboard)/bookings/[id]/page.tsx` — Booking detail
  - Full booking info
  - Status timeline
  - Payment info
  - Client info card
  - Action buttons (check-in, complete, cancel, refund)
- [x] `hooks/useBookings.ts` — `GET /bookings` with filters, mutations for status changes

---

## Phase 5 — Clients Management

- [x] `(dashboard)/clients/page.tsx`
  - Search by name/phone
  - Sort by last visit, total spend
  - Pagination
- [x] `components/clients/ClientTable.tsx`
  - Columns: Name, Phone, Total Bookings, Total Spent, Last Visit, Actions
- [x] `components/clients/CreateClientModal.tsx` — Add new client (name, phone, email optional)
- [x] `(dashboard)/clients/[id]/page.tsx` — Client profile
  - Client info + stats (total bookings, total spent, LTV)
  - Booking history table
  - Active memberships
  - Notes
- [x] `hooks/useClients.ts` — `GET /clients`, `POST /clients`, `GET /clients/:id`

---

## Phase 6 — Services Catalogue

> Requires API implementation (currently stub)

- [ ] **API:** `services/api/src/routes/services.ts` — full CRUD
  - `GET /services` — list tenant's services
  - `POST /services` — create service
  - `PATCH /services/:id` — update service
  - `DELETE /services/:id` — soft delete
- [ ] `(dashboard)/services/page.tsx`
  - Service cards grid (name, price, duration, category)
  - Toggle active/inactive
- [ ] `components/services/ServiceCard.tsx`
- [ ] `components/services/CreateServiceModal.tsx`
  - Name (Arabic + English)
  - Category, price, duration, capacity
  - Description, image upload
- [ ] `hooks/useServices.ts`

---

## Phase 7 — Staff Management

> Requires API implementation (currently stub)

- [ ] **API:** `services/api/src/routes/staff.ts` — full CRUD
  - `GET /staff` — list staff members
  - `POST /staff` — invite staff (sends OTP to phone)
  - `PATCH /staff/:id` — update role/permissions
  - `DELETE /staff/:id` — deactivate
- [ ] `(dashboard)/staff/page.tsx`
  - Staff list with avatar, role, schedule
  - Working hours config per staff member
- [ ] `components/staff/StaffCard.tsx`
- [ ] `components/staff/InviteStaffModal.tsx`
- [ ] `hooks/useStaff.ts`

---

## Phase 8 — Memberships (Phase 2 per roadmap)

- [ ] **API:** `services/api/src/routes/memberships.ts` — full CRUD
  - `GET /membership-plans` — list plans
  - `POST /membership-plans` — create plan
  - `GET /memberships` — list active memberships
  - `POST /memberships` — assign plan to client
  - `PATCH /memberships/:id` — freeze / unfreeze / cancel
- [ ] `(dashboard)/memberships/page.tsx`
  - Plans tab: configure membership plans
  - Members tab: list of active memberships with expiry, sessions used
- [ ] `components/memberships/PlanCard.tsx`
- [ ] `components/memberships/CreatePlanModal.tsx`
  - Name, price, duration type (monthly/sessions/days)
  - Session limit, freeze rules, auto-renew
- [ ] `components/memberships/MembershipTable.tsx`
- [ ] `hooks/useMemberships.ts`

---

## Phase 9 — Reports (Phase 2 per roadmap)

- [ ] **API:** `services/api/src/routes/reports.ts` — implement all 12 report types
  - `GET /reports/overview` — daily stats summary
  - `GET /reports/revenue` — revenue by period (daily/weekly/monthly)
  - `GET /reports/bookings` — booking volume, no-shows, peak times
  - `GET /reports/memberships` — active, churned, renewal rate
  - `GET /reports/staff` — sessions per staff, revenue per staff
  - `GET /reports/clients` — retention, LTV, new vs returning
- [ ] `(dashboard)/reports/page.tsx`
  - Period selector (today / week / month / custom range)
  - Revenue card + chart
  - Bookings volume chart
  - Top services by revenue
  - Top clients by spend
  - Staff performance table
- [ ] `components/reports/RevenueChart.tsx` — area chart (Recharts)
- [ ] `components/reports/BookingsChart.tsx` — bar chart
- [ ] `components/reports/StaffTable.tsx`
- [ ] `hooks/useReports.ts`

---

## Phase 10 — Settings

- [ ] `(dashboard)/settings/page.tsx` — tabbed settings page
  - **Business Info:** name (AR/EN), logo upload, phone, email, address
  - **Booking Settings:** advance booking window, cancellation policy, buffer time
  - **WhatsApp:** template previews, enable/disable per message type
  - **Payments:** Moyasar API key setup, VAT number, bank account for payouts
  - **Subscription:** current plan, usage, upgrade CTA
- [ ] `hooks/useSettings.ts`

---

## API Routes Needed (services/api gaps to fill)

| Route | Status | Priority |
|-------|--------|----------|
| `GET /reports/overview` | ❌ stub | Phase 3 |
| `GET /services`, `POST`, `PATCH`, `DELETE` | ❌ stub | Phase 6 |
| `GET /staff`, `POST`, `PATCH`, `DELETE` | ❌ stub | Phase 7 |
| `GET /clients`, `POST /clients` | ❌ stub | Phase 5 |
| `GET /clients/:id` | ❌ stub | Phase 5 |
| `GET /membership-plans`, `POST` | ❌ stub | Phase 8 |
| `GET /memberships`, `POST`, `PATCH` | ❌ stub | Phase 8 |
| `GET /reports/revenue` | ❌ stub | Phase 9 |
| `GET /reports/bookings` | ❌ stub | Phase 9 |
| `GET /tenants/me` | ❌ stub | Phase 10 |
| `PATCH /tenants/me` | ❌ stub | Phase 10 |

---

## Current Progress

### ✅ Done (previous sessions)
- `apps/web` — marketing landing page (localhost:3003)
- `services/api` — Fastify API with full Prisma schema, working auth + bookings routes
- `apps/mobile` — Flutter app with full auth BLoC, OTP screens, router guards
- Docker Compose with Postgres (5433) + Redis (6380)

### 🚧 Up Next
1. Scaffold `apps/dashboard` (Phase 0)
2. Implement auth pages (Phase 1)
3. Build dashboard shell (Phase 2)
4. Build overview page (Phase 3)
5. Build bookings management (Phase 4)
6. Build clients management (Phase 5)

---

## Notes

- **Port:** dashboard runs on `3001` locally
- **Theme:** dark, same design tokens as `apps/web` (copy globals.css vars)
- **Direction:** `dir="rtl"` on `<html>`, all layouts right-to-left
- **Charts:** use `recharts` (SSR-safe with `dynamic` import)
- **State:** React Query (`@tanstack/react-query`) for server state
- **Forms:** `react-hook-form` + `zod` for validation
- **Auth storage:** JWT in `localStorage` + `sessionStorage` fallback, read by API client
- **No Redux / Zustand** — React Query + Context is sufficient
