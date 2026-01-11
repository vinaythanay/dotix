# Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- MySQL 8.0+ installed and running
- npm or yarn package manager

## Step-by-Step Setup

### 1. Database Setup
```sql
CREATE DATABASE dotix_jobs;
```

### 2. Backend Setup
```bash
cd backend
npm install
cp env.example .env
# Edit .env with your database credentials and webhook URL
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
# Create .env.local with: NEXT_PUBLIC_API_URL=http://localhost:3001/api
npm run dev
```

### 4. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api
- Health Check: http://localhost:3001/health

## Testing Webhooks
1. Visit https://webhook.site to get a unique webhook URL
2. Update `WEBHOOK_URL` in backend `.env`
3. Create and run a job
4. Check webhook.site for the incoming request

