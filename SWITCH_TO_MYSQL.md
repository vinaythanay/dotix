# How to Switch from SQLite to MySQL

The application is currently configured to use SQLite for easy development. To switch to MySQL (as required by the assignment):

## Step 1: Install and Setup MySQL

1. Install MySQL if not already installed
2. Start MySQL service
3. Create database:
   ```sql
   CREATE DATABASE dotix_jobs;
   ```

## Step 2: Update Prisma Schema

Replace `backend/prisma/schema.prisma` with the MySQL version:

```bash
cd backend
copy prisma\schema.mysql.prisma prisma\schema.prisma
```

Or manually update `schema.prisma`:
- Change `provider = "sqlite"` to `provider = "mysql"`
- The model will automatically use MySQL types

## Step 3: Update Environment Variables

Edit `backend/.env`:
```env
DATABASE_URL="mysql://username:password@localhost:3306/dotix_jobs"
```

Replace:
- `username` with your MySQL username (e.g., `root`)
- `password` with your MySQL password
- `dotix_jobs` with your database name

## Step 4: Regenerate Prisma Client and Run Migrations

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

## Step 5: Update Controllers (if needed)

The controllers are already set up to handle both SQLite (string JSON) and MySQL (JSON type). If you switch to MySQL, you can simplify the payload handling since MySQL natively supports JSON.

## Current Status

- ✅ **SQLite**: Currently active and working
- 📋 **MySQL**: Available via `schema.mysql.prisma` - follow steps above to switch

