# Database Setup Instructions

## MySQL Setup Required

The application requires MySQL to be running. Here's how to set it up:

### Option 1: Install MySQL (if not installed)

1. Download MySQL from: https://dev.mysql.com/downloads/mysql/
2. Install MySQL Server
3. During installation, note your root password

### Option 2: Use Existing MySQL

1. Make sure MySQL service is running:
   ```powershell
   # Check if MySQL is running
   Get-Service | Where-Object {$_.Name -like "*mysql*"}
   ```

2. Start MySQL service if needed:
   ```powershell
   Start-Service MySQL80  # Adjust service name if different
   ```

### Create Database

1. Connect to MySQL:
   ```bash
   mysql -u root -p
   ```

2. Create the database:
   ```sql
   CREATE DATABASE dotix_jobs;
   ```

3. Create a user (optional, or use root):
   ```sql
   CREATE USER 'dotix_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON dotix_jobs.* TO 'dotix_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

### Update Backend .env File

Edit `backend/.env` with your MySQL credentials:

```env
DATABASE_URL="mysql://root:your_password@localhost:3306/dotix_jobs"
# OR if using a user:
DATABASE_URL="mysql://dotix_user:your_password@localhost:3306/dotix_jobs"
```

### Run Migrations

After setting up MySQL and updating .env:

```bash
cd backend
npx prisma migrate dev --name init
```

This will create the `jobs` table in your database.

### Verify Setup

You can verify the database is working:

```bash
cd backend
npx prisma studio
```

This opens a GUI to view your database tables.

## Alternative: Use SQLite for Development (Quick Start)

If you want to test quickly without MySQL, you can temporarily switch to SQLite:

1. Edit `backend/prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "sqlite"
     url      = "file:./dev.db"
   }
   ```

2. Update `backend/.env`:
   ```env
   DATABASE_URL="file:./dev.db"
   ```

3. Run migrations:
   ```bash
   cd backend
   npx prisma migrate dev --name init
   ```

**Note:** The assignment requires MySQL, so use SQLite only for quick testing. Switch back to MySQL for the final submission.

