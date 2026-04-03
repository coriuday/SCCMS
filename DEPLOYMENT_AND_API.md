# ============================================================
# SCCMS — Complete Deployment & API Documentation
# ============================================================

---

## 🐳 Docker Compose (local development)

```yaml
# docker-compose.yml
version: "3.9"

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "8080:8080"
    environment:
      DATABASE_URL: ${DATABASE_URL}
      JWT_SECRET: ${JWT_SECRET}
      MAIL_USERNAME: ${MAIL_USERNAME}
      MAIL_PASSWORD: ${MAIL_PASSWORD}
      ALLOWED_ORIGINS: http://localhost:3000
      SWAGGER_ENABLED: "true"
    depends_on:
      - postgres
    restart: unless-stopped

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:8080/api/v1
      NEXT_PUBLIC_WS_URL: ws://localhost:8080/ws
    depends_on:
      - backend
    restart: unless-stopped

  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: sccms_db
      POSTGRES_USER: sccms_user
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

---

## 🐳 Backend Dockerfile

```dockerfile
# backend/Dockerfile
FROM eclipse-temurin:21-jdk-alpine AS builder
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN ./mvnw clean package -DskipTests

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

---

## 🐳 Frontend Dockerfile

```dockerfile
# frontend/Dockerfile
FROM oven/bun:1 AS builder
WORKDIR /app
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

---

## 🌐 Deployment Guide

### Frontend → Vercel
```bash
# Install Vercel CLI
bun add -g vercel

# Deploy
cd frontend
vercel --prod

# Environment variables to set in Vercel dashboard:
# NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api/v1
# NEXT_PUBLIC_WS_URL=wss://your-backend.railway.app/ws
```

### Backend → Railway
```bash
# railway.toml
[build]
builder = "DOCKERFILE"
dockerfilePath = "backend/Dockerfile"

[deploy]
startCommand = "java -jar app.jar"
healthcheckPath = "/actuator/health"
healthcheckTimeout = 300

# Set env vars in Railway dashboard:
# DATABASE_URL, JWT_SECRET, MAIL_USERNAME, MAIL_PASSWORD, ALLOWED_ORIGINS
```

### Database → Supabase
1. Create project at supabase.com
2. Copy connection string (pooler mode for production)
3. Run Prisma migrations: `bunx prisma db push`
4. Enable Row Level Security on all tables

---

## 📋 API Documentation

Base URL: `https://api.sccms.campus/api/v1`
Auth: Bearer JWT in `Authorization` header

### Authentication

| Method | Endpoint            | Body                              | Response        |
|--------|---------------------|-----------------------------------|-----------------|
| POST   | /auth/register      | email, password, fullName         | AuthResponse    |
| POST   | /auth/login         | email, password                   | AuthResponse    |
| POST   | /auth/refresh       | refreshToken                      | AuthResponse    |
| POST   | /auth/logout        | refreshToken                      | 204 No Content  |

**AuthResponse**
```json
{
  "accessToken": "eyJ...",
  "refreshToken": "eyJ...",
  "userId": "uuid",
  "fullName": "Jane Doe",
  "role": "STUDENT"
}
```

---

### Complaints

| Method | Endpoint                   | Role                   | Description              |
|--------|----------------------------|------------------------|--------------------------|
| POST   | /complaints                | STUDENT, STAFF         | Submit new complaint     |
| GET    | /complaints/my             | STUDENT, STAFF         | My complaints (paginated)|
| GET    | /complaints/:id            | Authenticated          | Get complaint details    |
| GET    | /complaints                | ADMIN, SUPER_ADMIN     | All complaints + filters |
| PUT    | /complaints/:id/status     | ADMIN, SUPER_ADMIN     | Update status            |

**Query params for GET /complaints:**
- `status` — PENDING | IN_PROGRESS | RESOLVED | ESCALATED
- `priority` — LOW | MEDIUM | HIGH | CRITICAL
- `departmentId` — UUID
- `search` — free-text search in title/description
- `page`, `size`, `sort` — pagination

**POST /complaints body:**
```json
{
  "title": "Broken projector in Lab 3",
  "description": "The ceiling projector in Computer Lab 3 has been non-functional for 3 days...",
  "location": "Block C, Lab 3",
  "categoryId": "uuid-optional"
}
```

**PUT /complaints/:id/status body:**
```json
{
  "status": "IN_PROGRESS",
  "priority": "HIGH",
  "assignedToId": "uuid-optional",
  "departmentId": "uuid-optional",
  "remarks": "Technician scheduled for tomorrow"
}
```

---

### Analytics

| Method | Endpoint                        | Params              |
|--------|---------------------------------|---------------------|
| GET    | /analytics/overview             | —                   |
| GET    | /analytics/trends               | days=30             |
| GET    | /analytics/department-performance | from, to (dates)  |
| GET    | /analytics/category-distribution | —                  |
| GET    | /analytics/resolution-time      | —                   |

---

### Notifications

| Method | Endpoint                   | Description                    |
|--------|----------------------------|--------------------------------|
| GET    | /notifications             | My notifications (paginated)   |
| PUT    | /notifications/:id/read    | Mark as read                   |
| PUT    | /notifications/read-all    | Mark all as read               |

---

## 🔒 Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:pass@host:5432/sccms_db
JWT_SECRET=<base64-encoded-256-bit-secret>
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=noreply@campus.edu
MAIL_PASSWORD=<app-password>
ALLOWED_ORIGINS=https://sccms.vercel.app
SWAGGER_ENABLED=false
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=https://api.sccms.campus/api/v1
NEXT_PUBLIC_WS_URL=wss://api.sccms.campus/ws
```

---

## 🚀 Future Enhancements

1. **Chatbot assistant** — LLM-powered complaint filing helper (LangChain4j + Spring Boot)
2. **Map-based tagging** — Leaflet.js complaint location picker
3. **Admin leaderboard** — Gamified resolution performance rankings
4. **Push notifications** — Firebase Cloud Messaging for mobile
5. **SLA tracking** — Configurable deadlines per category, auto-escalation
6. **Multi-language support** — i18n with next-intl
7. **Offline support** — PWA with service worker for students
8. **Bulk actions** — Admin bulk status updates and CSV export
9. **SMS notifications** — Twilio integration
10. **AI chatbot** — Train on complaint history for smart suggestions
