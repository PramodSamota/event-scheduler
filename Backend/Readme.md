# 🎯 Event Scheduler Backend (Node.js + Express + PostgreSQL)

## 📘 Overview

This is the backend API for the **Event Scheduler Web Application**.

It handles:

- User Authentication (Signup/Login/Logout)
- JWT-based sessions stored in **HTTP-only cookies**
- Event CRUD (Create, Read, Update, Delete)
- RSVP system (Join / Leave events)
- User Dashboard & Profile
- Secure Prisma ORM Database Integration with PostgreSQL

---

## 🧱 Tech Stack

- **Node.js** + **Express.js** — Server & API
- **PostgreSQL** — Database
- **Prisma ORM** — Schema & DB queries
- **JWT** — Authentication
- **HTTP-only Cookies** — Secure sessions
- **bcryptjs** — Password hashing
- **dotenv** — Environment variables
- **CORS** — Cross-origin support

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/event-scheduler.git
cd event-scheduler/backend
```

2️⃣ Install Dependencies
npm install

3️⃣ Setup Environment Variables

Create a .env file:

DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/eventdb"
JWT_SECRET="your-secret-key"
CLIENT_URL="http://localhost:5173"
PORT=8000

4️⃣ Generate Prisma Client
npx prisma generate

5️⃣ Run Database Migrations
npx prisma migrate dev --name init

6️⃣ Start the Backend Server
npm run dev
