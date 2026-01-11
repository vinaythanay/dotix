# Dotix Job Scheduler & Automation System

A full-stack job scheduler and automation dashboard that allows users to create tasks, run them, track their status, and trigger webhooks when tasks complete.

## 🏗️ Architecture

### Project Structure
```
dotix/
├── frontend/          # Next.js React application
│   ├── app/          # Next.js app router pages
│   ├── components/    # React components
│   └── lib/          # API client utilities
├── backend/          # Express.js API server
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic (webhooks)
│   │   └── middleware/   # Error handling
│   └── prisma/       # Database schema
└── README.md
```

### Tech Stack

**Frontend:**
- Next.js 14 (React 18)
- TypeScript
- Tailwind CSS
- Axios for API calls

**Backend:**
- Node.js with Express
- TypeScript
- Prisma ORM
- MySQL Database

**Database:**
- MySQL

## 📊 Database Schema

### Jobs Table
```sql
CREATE TABLE jobs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  taskName VARCHAR(255) NOT NULL,
  payload JSON NOT NULL,
  priority ENUM('Low', 'Medium', 'High') NOT NULL,
  status ENUM('pending', 'running', 'completed') DEFAULT 'pending',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_priority (priority)
);
```

### ER Diagram
```
┌─────────────┐
│    Jobs     │
├─────────────┤
│ id (PK)     │
│ taskName    │
│ payload     │
│ priority    │
│ status      │
│ createdAt   │
│ updatedAt   │
└─────────────┘
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- MySQL 8.0+
- Git

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp env.example .env
```

Edit `.env` file:
```env
DATABASE_URL="mysql://username:password@localhost:3306/dotix_jobs"
PORT=3001
NODE_ENV=development
WEBHOOK_URL="https://webhook.site/your-unique-id"
```

4. Create MySQL database:
```sql
CREATE DATABASE dotix_jobs;
```

5. Run Prisma migrations:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

6. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📡 API Documentation

### Base URL
```
http://localhost:3001/api
```

### Endpoints

#### 1. Create Job
**POST** `/jobs`

Creates a new job with status "pending".

**Request Body:**
```json
{
  "taskName": "Send Email Report",
  "payload": "{\"to\": \"user@example.com\", \"subject\": \"Report\"}",
  "priority": "High"
}
```

**Response:**
```json
{
  "id": 1,
  "taskName": "Send Email Report",
  "payload": {"to": "user@example.com", "subject": "Report"},
  "priority": "High",
  "status": "pending",
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

#### 2. List Jobs
**GET** `/jobs`

Retrieves all jobs with optional filtering.

**Query Parameters:**
- `status` (optional): Filter by status (pending, running, completed)
- `priority` (optional): Filter by priority (Low, Medium, High)

**Example:**
```
GET /jobs?status=pending&priority=High
```

**Response:**
```json
[
  {
    "id": 1,
    "taskName": "Send Email Report",
    "payload": {...},
    "priority": "High",
    "status": "pending",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
]
```

#### 3. Get Job by ID
**GET** `/jobs/:id`

Retrieves a specific job by ID.

**Response:**
```json
{
  "id": 1,
  "taskName": "Send Email Report",
  "payload": {...},
  "priority": "High",
  "status": "pending",
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

#### 4. Run Job
**POST** `/run-job/:id`

Simulates running a background job:
1. Sets status to "running"
2. Waits 3 seconds (simulates processing)
3. Sets status to "completed"
4. Triggers webhook

**Response:**
```json
{
  "id": 1,
  "taskName": "Send Email Report",
  "payload": {...},
  "priority": "High",
  "status": "running",
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:03.000Z"
}
```

**Note:** The job status will be updated to "completed" after 3 seconds, and a webhook will be triggered.

## 🔗 Webhook Integration

### How Webhooks Work

When a job completes (status changes to "completed"), the system automatically sends a POST request to the configured webhook URL.

**Webhook Payload:**
```json
{
  "jobId": 1,
  "taskName": "Send Email Report",
  "priority": "High",
  "payload": {
    "to": "user@example.com",
    "subject": "Report"
  },
  "completedAt": "2024-01-15T10:00:03.000Z"
}
```

### Testing Webhooks

1. Get a test webhook URL from [webhook.site](https://webhook.site)
2. Update `WEBHOOK_URL` in backend `.env` file
3. Run a job and check the webhook site for incoming requests

### Webhook Logging

All webhook requests and responses are logged to the console:
- Success: Status code and response data
- Failure: Error message and response details

Webhook failures do not affect job completion - jobs are marked as completed even if the webhook fails.

## 🎨 Features

### Frontend Dashboard
- ✅ Create new jobs with task name, JSON payload, and priority
- ✅ View all jobs in a sortable table
- ✅ Filter jobs by status and priority
- ✅ Run pending jobs with one click
- ✅ View job details in a modal
- ✅ Real-time status updates (auto-refresh every 2 seconds)
- ✅ Modern, responsive UI with Tailwind CSS

### Backend API
- ✅ RESTful API design
- ✅ Input validation
- ✅ Error handling middleware
- ✅ Async job processing simulation
- ✅ Webhook integration
- ✅ Database indexing for performance

## 🧪 Testing

### Manual Testing Flow

1. **Create a Job:**
   - Fill in task name, payload (JSON), and select priority
   - Click "Create Job"
   - Job appears in dashboard with "pending" status

2. **Run a Job:**
   - Click "Run" button on a pending job
   - Status changes to "running"
   - After 3 seconds, status changes to "completed"
   - Webhook is triggered (check webhook.site)

3. **Filter Jobs:**
   - Use status and priority filters
   - Table updates to show filtered results

4. **View Job Details:**
   - Click "View" button on any job
   - Modal shows full job information including formatted JSON payload

## 🔒 Security Considerations

- Input validation on all API endpoints
- JSON payload validation
- SQL injection prevention via Prisma ORM
- CORS configuration for frontend-backend communication
- Environment variables for sensitive configuration

## 📝 Environment Variables

### Backend (.env)
- `DATABASE_URL`: MySQL connection string
- `PORT`: Server port (default: 3001)
- `NODE_ENV`: Environment (development/production)
- `WEBHOOK_URL`: Webhook endpoint URL

### Frontend (.env.local)
- `NEXT_PUBLIC_API_URL`: Backend API base URL

## 🚢 Deployment

### Backend Deployment
1. Build the TypeScript code: `npm run build`
2. Set environment variables on hosting platform
3. Run database migrations: `npx prisma migrate deploy`
4. Start server: `npm start`

### Frontend Deployment
1. Build the Next.js app: `npm run build`
2. Set `NEXT_PUBLIC_API_URL` to production API URL
3. Deploy to Vercel, Netlify, or similar platform

## 📦 Production Readiness

- ✅ Environment variable management
- ✅ Error handling and logging
- ✅ Input validation
- ✅ Database indexing
- ✅ TypeScript for type safety
- ✅ Modular code structure
- ✅ RESTful API design

## 🤖 AI Usage Disclosure

**AI Tools Used:**
- Cursor AI (Claude Sonnet 4.5) - Primary development assistant

**What AI Helped With:**
- **Project Structure & Architecture**: AI assisted in designing the overall project structure, separating frontend and backend, and organizing code into controllers, routes, services, and middleware.

- **Backend Development**: AI helped write the Express.js backend code including:
  - API route handlers and controllers
  - Prisma database schema design
  - Webhook service implementation
  - Error handling middleware
  - Async job processing logic

- **Frontend Development**: AI assisted in building the React/Next.js frontend:
  - Component structure (JobForm, JobDashboard, JobDetailModal)
  - API client utilities
  - State management and data fetching
  - UI styling with Tailwind CSS

- **Database Design**: AI helped design the MySQL schema with proper indexes and data types.

- **Documentation**: AI assisted in writing this comprehensive README including API documentation, setup instructions, and architecture explanation.

**Prompts Used:**
The primary prompt was the full assignment specification provided, which included detailed requirements for:
- Job creation and management system
- Dashboard with filtering capabilities
- Webhook integration
- Database schema requirements
- Tech stack preferences

AI was used as a coding assistant throughout the development process to generate boilerplate code, implement features according to specifications, and ensure best practices.

---

## 👤 Author

Built for Dotix Technologies Full Stack Developer Skill Test

## 📄 License

This project is created for assessment purposes.

