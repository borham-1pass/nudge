# nudge — نظام الحجز والاشتراكات 🟣

> برنامج الكاشير الأول للخدمات في السعودية. مُصمَّم كمنافس مباشر لـ Rekaz.io

---

## المشروع

**nudge** هو منصة SaaS متكاملة لإدارة الحجوزات والاشتراكات لقطاع الخدمات (نوادي رياضية، صالونات، عيادات، أكاديميات، وأكثر من 12 مجال).

### الميزات الرئيسية
- 📅 نظام حجوزات ذكي مع إدارة الطاقة الاستيعابية
- 👥 إدارة اشتراكات مرنة مع تجديد أوتوماتيك
- 💳 دفع اونلاين — مدى، آبل باي، STC Pay، تمارا، تابي
- 💬 واتساب أوتوماتيك (تأكيد، تذكير، تقييم)
- 📊 أكثر من 12 تقرير
- 🌐 موقع حجز احترافي لكل مشروع
- 📱 تطبيق موبايل للموظفين (Flutter — iOS & Android)
- 🧾 فواتير ضريبية متوافقة مع ZATCA

---

## هيكل المشروع

```
nudge/
├── apps/
│   ├── web/          ← Next.js 14 (موقع nudge + صفحات الحجز)
│   └── mobile/       ← Flutter (تطبيق كاشير للموظفين)
├── packages/
│   ├── ui/           ← Design tokens + brand system
│   └── db/           ← Prisma schema (PostgreSQL)
├── services/
│   └── api/          ← Fastify REST API
├── docker-compose.yml
└── README.md         ← أنت هنا
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Web | Next.js 14 (App Router) + Tailwind CSS + Framer Motion |
| Mobile | Flutter 3 (Dart) + BLoC + go_router + fl_chart |
| API | Node.js + Fastify + TypeScript |
| Database | PostgreSQL 16 + Prisma ORM + Row Level Security |
| Cache/Queue | Redis (Upstash) + BullMQ |
| Storage | AWS S3 me-south-1 + CloudFront |
| Payments | Moyasar (Mada, Visa, Apple Pay, STC Pay, Tamara, Tabby) |
| WhatsApp | Meta Cloud API (Official) |
| Auth | JWT + SMS/WhatsApp OTP |
| Infra | AWS me-south-1 بحرين (PDPL compliance) |

---

## Quick Start (Local Dev)

### Prerequisites
- Node.js ≥ 20
- Flutter ≥ 3.22
- Docker Desktop

### 1. Clone & Install
```bash
git clone git@github.com:borham-1pass/nudge.git
cd nudge
npm install
```

### 2. Start Database & Redis
```bash
docker-compose up -d postgres redis
```

### 3. Setup Database
```bash
cp services/api/.env.example services/api/.env
# Edit .env with your values

npm run db:generate
npm run db:migrate
```

### 4. Start Development
```bash
# Web + API together
npm run dev

# Or individually:
# Web:     cd apps/web && npm run dev
# API:     cd services/api && npm run dev
# Mobile:  cd apps/mobile && flutter run
```

### 5. Open in Browser
- Web: http://localhost:3000
- API: http://localhost:4000
- Swagger: http://localhost:4000/docs

---

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/v1/auth/otp/send | إرسال OTP |
| POST | /api/v1/auth/otp/verify | التحقق من OTP + JWT |
| GET  | /api/v1/auth/me | بيانات المستخدم |
| GET  | /api/v1/bookings | قائمة الحجوزات |
| POST | /api/v1/bookings | حجز جديد |
| PATCH| /api/v1/bookings/:id/status | تغيير حالة الحجز |
| GET  | /api/v1/clients | قائمة العملاء |
| GET  | /api/v1/memberships | قائمة الاشتراكات |
| GET  | /api/v1/payments | المدفوعات |
| GET  | /api/v1/reports | التقارير |

---

## Database Models

- **Tenant** — المشروع (multi-tenant)
- **Branch** — الفروع
- **User** — المستخدمون (auth)
- **Staff** — الموظفون
- **Client** — العملاء
- **Service** — الخدمات
- **Booking** — الحجوزات
- **MembershipPlan** — خطط الاشتراك
- **Membership** — اشتراكات العملاء
- **Payment** — المدفوعات
- **Invoice** — الفواتير (ZATCA)
- **WhatsAppMessage** — رسائل الواتساب
- **AttendanceLog** — سجل الحضور

---

## Pricing Plans

| Plan | Price/mo | Key Features |
|------|---------|-------------|
| Starter | SAR 149 | 1 موظف، 50 حجز، 100 رسالة واتساب |
| Growth | SAR 349 | 5 موظفين، حجوزات غير محدودة، واتساب كامل، جميع التقارير |
| Pro | SAR 699 | 15 موظف، اشتراكات، تطبيق Flutter، BNPL |
| Enterprise | Custom | غير محدود، متعدد الفروع، white-label |

---

## Roadmap

### Phase 1 (Months 1–3) — MVP
- [x] Authentication (OTP WhatsApp/SMS)
- [x] Service & Staff management
- [x] Booking flow
- [x] Moyasar payment integration
- [x] WhatsApp confirmations & reminders
- [x] Dashboard & basic reports
- [x] Landing page

### Phase 2 (Months 4–6) — Growth
- [ ] Memberships & subscriptions
- [ ] Client portal (self-service booking)
- [ ] Flutter staff app
- [ ] Full reports suite (12+)
- [ ] BNPL (Tamara & Tabby)
- [ ] Review & ratings system

### Phase 3 (Months 7–12) — Scale
- [ ] Multi-location support
- [ ] Loyalty program
- [ ] Marketplace listing
- [ ] Public API
- [ ] White-label solution
- [ ] ISO 27001 compliance

---

## Brand Identity

**Color Philosophy:** Rekaz owns red/coral. nudge owns **deep violet-indigo** (#6366F1) + **electric lime** (#A3E635) accent. Modern, premium, Arabic-first.

**Inspiration:** Linear, Vercel, Framer — feels like a tech company, not legacy SaaS.

**Font:** IBM Plex Sans Arabic (Arabic-first, excellent RTL support)

---

## Target Markets

1. 🏋️ **Sports clubs** — الأولوية القصوى
2. 💈 **Salons & Beauty** — الثانية
3. 🧘 **Yoga & Pilates studios**
4. 📸 **Photography studios**
5. 🏥 **Clinics & wellness centers**

---

## Team

- **Product & Dev:** TBD
- **Design:** TBD
- **Marketing:** TBD

---

## Legal & Compliance

- **VAT:** 15% Saudi VAT on all transactions
- **ZATCA Phase 2:** QR code invoicing enabled
- **PDPL:** Data stored in AWS me-south-1 (Bahrain)
- **SAMA:** Payment processing via licensed gateway (Moyasar)

---

Built with 💜 for Saudi entrepreneurs.
