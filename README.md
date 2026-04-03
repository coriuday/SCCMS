# Smart Campus Complaint Management System (SCCMS)

> **Advanced / Industry-Ready Full Stack Web Application**
> Next.js 14 · Spring Boot 3 · Supabase PostgreSQL · JWT + RBAC · AI categorization

---

## 📦 Repository Structure

```
sccms/
├── backend/                          ← Spring Boot (Java 21)
│   ├── src/main/java/com/sccms/
│   │   ├── auth/                     ← Register, login, refresh, logout
│   │   │   ├── AuthController.java
│   │   │   ├── AuthService.java
│   │   │   └── dto/
│   │   ├── complaint/                ← Core complaint module
│   │   │   ├── Complaint.java        ← JPA entity
│   │   │   ├── ComplaintController.java
│   │   │   ├── ComplaintService.java
│   │   │   ├── ComplaintRepository.java
│   │   │   ├── ComplaintMapper.java  ← MapStruct
│   │   │   ├── ComplaintStatus.java  ← Enum
│   │   │   ├── Priority.java         ← Enum
│   │   │   ├── StatusLog.java
│   │   │   ├── MediaFile.java
│   │   │   ├── TicketNumberGenerator.java
│   │   │   └── dto/
│   │   ├── user/
│   │   │   ├── User.java
│   │   │   ├── UserRepository.java
│   │   │   └── Role.java
│   │   ├── department/
│   │   ├── category/
│   │   ├── analytics/
│   │   │   ├── AnalyticsController.java
│   │   │   └── AnalyticsService.java
│   │   ├── smart/
│   │   │   └── AiCategorizationService.java
│   │   ├── notification/
│   │   │   ├── NotificationService.java
│   │   │   └── WebSocketConfig.java
│   │   ├── audit/
│   │   │   └── AuditService.java
│   │   ├── security/
│   │   │   ├── JwtService.java
│   │   │   ├── JwtAuthenticationFilter.java
│   │   │   ├── UserPrincipal.java
│   │   │   └── UserDetailsServiceImpl.java
│   │   ├── config/
│   │   │   ├── SecurityConfig.java
│   │   │   ├── OpenApiConfig.java
│   │   │   ├── ApplicationConfig.java
│   │   │   └── RateLimitConfig.java
│   │   └── exception/
│   │       ├── GlobalExceptionHandler.java
│   │       ├── ResourceNotFoundException.java
│   │       ├── DuplicateResourceException.java
│   │       └── RateLimitException.java
│   └── src/main/resources/
│       ├── application.yml
│       └── db/migration/             ← Flyway SQL migrations
│           ├── V1__init_schema.sql
│           └── V2__seed_categories.sql
│
├── frontend/                         ← Next.js 14 (App Router, Bun)
│   ├── app/
│   │   ├── (auth)/login/page.tsx
│   │   ├── (auth)/register/page.tsx
│   │   ├── (dashboard)/layout.tsx
│   │   ├── (dashboard)/complaints/
│   │   ├── (dashboard)/admin/
│   │   ├── (dashboard)/analytics/
│   │   └── (dashboard)/notifications/
│   ├── components/
│   │   ├── complaint/                ← SubmitForm, Timeline, Cards, Badges
│   │   ├── admin/                    ← Tables, modals, filters
│   │   ├── analytics/                ← Charts (Recharts)
│   │   ├── layout/                   ← Sidebar, TopBar, NotificationBell
│   │   └── theme/                    ← ThemeSwitcher
│   ├── lib/
│   │   ├── api/                      ← Axios clients per domain
│   │   ├── hooks/                    ← SWR-style data hooks
│   │   ├── store/                    ← Zustand (auth, notifications)
│   │   └── utils/
│   └── styles/                       ← SCSS tokens + component styles
│
├── prisma/
│   └── schema.prisma                 ← Full DB schema with all relations
│
└── DEPLOYMENT_AND_API.md             ← Docker, Vercel, Railway, API docs
```

---

## 🚀 Quick Start

### Prerequisites
- Java 21, Maven 3.9+
- Bun 1.x
- Supabase account (free tier works)
- PostgreSQL 16 (or use Docker Compose)

### 1. Clone and setup

```bash
git clone https://github.com/your-org/sccms.git
cd sccms
```

### 2. Database

```bash
# Push Prisma schema to Supabase
cd prisma
bunx prisma db push
bunx prisma generate
```

### 3. Backend

```bash
cd backend
cp .env.example .env           # fill in DATABASE_URL, JWT_SECRET, MAIL_*
./mvnw spring-boot:run
# Swagger UI: http://localhost:8080/swagger-ui.html
```

### 4. Frontend

```bash
cd frontend
cp .env.local.example .env.local
bun install
bun dev
# App: http://localhost:3000
```

### 5. Full stack with Docker

```bash
docker-compose up --build
```

---

## 🔐 Security Implementation

| Layer          | Implementation                                                    |
|----------------|-------------------------------------------------------------------|
| Authentication | JWT access tokens (24h) + refresh tokens (7d) via HTTP-only flow |
| Authorization  | Spring `@PreAuthorize` + method-level RBAC                        |
| Input validation | Bean Validation (`@Valid`) + Zod on frontend                    |
| Rate limiting  | Bucket4j token-bucket per IP (100 req/s, refills 10/s)           |
| Password       | BCrypt (strength 12)                                              |
| Audit logging  | Every state change written to `audit_logs` table                 |
| CORS           | Strict origin allowlist from environment                         |
| SQL injection  | JPA + parameterized queries — no raw SQL                         |

---

## 🧠 AI Features

| Feature                  | Implementation                                                  |
|--------------------------|-----------------------------------------------------------------|
| Auto-categorization      | Keyword-matching (swap for ML endpoint in prod)                |
| Priority scoring         | Urgency keyword scoring (0–1 float)                            |
| Duplicate detection      | Similar title + same user within 7-day window                  |
| **Production upgrade**   | Replace `AiCategorizationService` with REST call to FastAPI + sentence-transformers |

---

## 📊 Analytics Endpoints

All responses are paginated or time-windowed. The analytics service runs on **read-only transactions** to avoid locking write paths.

---

## 🧪 Testing

```bash
# Backend unit + integration tests
cd backend && ./mvnw test

# API testing (import collection)
# /docs/SCCMS.postman_collection.json

# Frontend type-check
cd frontend && bun run type-check
```

---

## 📄 License

MIT — build, adapt, and deploy freely.

---

## 🤝 Community & Guidelines

We welcome contributions and value our community!

- [Code of Conduct](CODE_OF_CONDUCT.md): Please read this to understand our community standards.
- [Contributing Guidelines](CONTRIBUTING.md): Learn how to submit pull requests, report bugs, and suggest features.
- [Security Policy](SECURITY.md): Instructions for safely reporting security vulnerabilities.
- [License](LICENSE): MIT Licensed.
