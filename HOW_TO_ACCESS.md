# 🌐 How to Access the Website

## Quick Access

**Open your web browser and go to:**
```
http://localhost:3000
```

## Application Status

### ✅ Backend Server
- **URL**: http://localhost:3001
- **Status**: Running
- **API Endpoint**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/health

### ✅ Frontend Server  
- **URL**: http://localhost:3000
- **Status**: Starting/Running
- **Wait**: If page doesn't load, wait 10-15 seconds for Next.js to compile

## If the Website Doesn't Load

### Option 1: Wait and Refresh
1. Wait 10-15 seconds for Next.js to finish compiling
2. Refresh the page (F5 or Ctrl+R)
3. The page should load

### Option 2: Check if Servers are Running

**Check Backend:**
```powershell
# Open PowerShell and run:
Invoke-WebRequest -Uri "http://localhost:3001/health"
```
If this works, backend is running ✅

**Check Frontend:**
```powershell
# Open PowerShell and run:
Invoke-WebRequest -Uri "http://localhost:3000"
```
If this works, frontend is running ✅

### Option 3: Restart Servers

**Restart Backend:**
```bash
cd backend
npm run dev
```

**Restart Frontend:**
```bash
cd frontend
npm run dev
```

## What You Should See

When you open http://localhost:3000, you should see:

1. **Header**: "Dotix Job Scheduler"
2. **Left Side**: "Create New Job" form with:
   - Task Name field
   - Payload (JSON) textarea
   - Priority dropdown
   - Create Job button

3. **Right Side**: "Job Dashboard" with:
   - Filters (Status and Priority)
   - Table showing all jobs
   - View and Run buttons

## Troubleshooting

### Port Already in Use
If you see "port already in use" error:
```powershell
# Kill process on port 3000
Get-NetTCPConnection -LocalPort 3000 | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force }

# Kill process on port 3001
Get-NetTCPConnection -LocalPort 3001 | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force }
```

### Frontend Can't Connect to Backend
Check that `frontend/.env.local` exists with:
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Database Errors
The database is SQLite and should work automatically. If you see database errors, check:
- `backend/.env` has correct DATABASE_URL
- Database file exists at `backend/prisma/dev.db`

## Quick Test

1. Open http://localhost:3000
2. Fill in the form:
   - Task Name: "My First Job"
   - Payload: `{"test": "data"}`
   - Priority: High
3. Click "Create Job"
4. You should see the job appear in the dashboard
5. Click "Run" on the job
6. Watch it change from "pending" → "running" → "completed"

## Need Help?

If the website still doesn't work:
1. Check the terminal/console for error messages
2. Make sure both servers are running
3. Try restarting both servers
4. Check browser console (F12) for any errors

