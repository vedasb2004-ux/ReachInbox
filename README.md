# ReachInbox – Email Scheduling Platform

A full-stack email scheduling application developed as part of the **Outbox Labs SDE Intern Assignment**.

ReachInbox allows users to manage emails through a web interface, schedule emails for future delivery, and view scheduled and sent email records.

## 1. Project Overview

ReachInbox is designed to simplify email outreach by providing an interface for composing, scheduling, searching, and managing emails.

The application follows a frontend-backend architecture with asynchronous email processing using Redis and BullMQ.

## 2. Tech Stack

### Frontend
- React.js
- TypeScript
- Vite
- CSS
- React Router

### Backend
- Node.js
- Express.js
- TypeScript
- REST APIs

### Database and Infrastructure
- MySQL – Relational database
- Redis – Queue infrastructure
- BullMQ – Background job processing
- Elasticsearch – Search integration (where configured)
- Nodemailer – Email delivery integration
- Ethereal Email – Email testing service

## 3. Project Structure

```text
ReachInbox/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.ts
│   │   │   ├── redis.ts
│   │   │   └── elasticsearch.ts
│   │   │
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── queues/
│   │   │   └── email.queue.ts
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── workers/
│   │   │   └── email.worker.ts
│   │   └── server.ts
│   │
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## 4. Prerequisites

Install the following before running the application:

- Node.js
- npm
- MySQL
- Redis
- Git

## 5. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

Configure the required environment variables:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=reachinbox

REDIS_HOST=localhost
REDIS_PORT=6379

ELASTICSEARCH_URL=http://localhost:9200

WORKER_CONCURRENCY=5
MIN_EMAIL_DELAY_MS=2000
MAX_EMAILS_PER_HOUR=200
```

Configure your email SMTP credentials separately according to the email service implementation.

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

## 6. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 7. Ethereal Email Configuration

Ethereal Email can be used as a testing SMTP service to verify email delivery without sending actual emails to recipients.

Setup:

1. Visit https://ethereal.email/
2. Create a test email account.
3. Obtain SMTP credentials.
4. Configure the SMTP host, port, username, and password in the backend environment.
5. Connect the credentials to the Nodemailer transporter.
6. Verify sent email previews using the Ethereal preview URL.

Never commit SMTP credentials or other sensitive environment variables to GitHub.

## 8. Architecture Overview

The application follows a modular architecture.

```text
             React Frontend
                   |
                   |
              REST APIs
                   |
                   |
             Express Server
                   |
          -------------------
          |        |        |
        MySQL    Redis   Elasticsearch
                   |
                   |
              BullMQ Queue
                   |
                   |
              Email Worker
                   |
                   |
             SMTP Service
                   |
                   |
              Email Delivery
```

### Components

- **Frontend:** Provides the user interface for authentication, composing emails, and managing email records.
- **Express Server:** Handles incoming API requests and application logic.
- **MySQL:** Provides relational data storage.
- **Redis:** Supports background job queue infrastructure.
- **BullMQ:** Manages asynchronous email jobs.
- **Email Worker:** Processes queued email jobs.
- **SMTP Service:** Handles email delivery through the configured email provider.

## 9. How Email Scheduling Works

The intended scheduling workflow is:

1. The user composes an email using the frontend.
2. The frontend sends the email details to the backend API.
3. The backend validates the request.
4. The email job is added to the BullMQ queue with its scheduled execution time.
5. Redis stores the queue job.
6. The worker processes the job when it becomes eligible.
7. The email is sent through the configured SMTP service.
8. The email status is updated in the application.

## 10. Persistence After Restart

Redis and BullMQ provide mechanisms for retaining queued jobs across application restarts when persistence is configured correctly.

For reliable restart recovery:

- Redis persistence should be enabled.
- Scheduled jobs should remain stored in Redis.
- The worker should reconnect to the queue after restarting.
- Job states should be maintained.
- Email records should be stored in the database.

The restart scenario must be tested to verify that future scheduled emails are retained and processed after restarting the application.

## 11. Rate Limiting and Concurrency

### Rate Limiting

Rate limiting is intended to control the number of emails sent within a specific time period.

Configuration:

```env
MAX_EMAILS_PER_HOUR=200
```

### Concurrency

Worker concurrency controls how many email jobs can be processed simultaneously.

Configuration:

```env
WORKER_CONCURRENCY=5
```

### Minimum Email Delay

```env
MIN_EMAIL_DELAY_MS=2000
```

These settings define the intended processing limits and must be connected to the worker and queue implementation to enforce them.

## 12. Features

### Frontend

- Login interface
- Dashboard
- Email composition interface
- Scheduled emails page
- Sent emails page
- Email listing components
- Email search interface
- Reusable UI components
- API integration services

### Backend

- Express.js application
- REST API routes
- Email controllers and services
- Email queue configuration
- Background worker structure
- MySQL configuration
- Redis configuration
- Elasticsearch configuration
- Email validation utilities

**Note:** Only mark a feature as completed when it has been implemented and tested successfully. In particular, verify authentication, actual email delivery, database persistence, restart recovery, rate limiting, and concurrency before claiming those features are complete.

## 13. Assumptions and Trade-offs

- Ethereal Email is intended for testing email delivery.
- Redis and BullMQ are used for asynchronous job processing.
- MySQL is selected for relational data storage.
- Background workers separate email processing from API request handling.
- The application is divided into frontend and backend modules for maintainability.
- External service credentials are managed through environment variables.
- Production deployment requires proper configuration of the database, Redis, SMTP, and environment variables.

## 14. Running the Application

Start the required services first:

- MySQL
- Redis
- Elasticsearch, if using the search integration

Then start the backend:

```bash
cd backend
npm install
npm run dev
```

In another terminal, start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend in your browser:

http://localhost:5173/

---

## 15. Author

**Veda S B**

B.Tech – Information Science and Engineering

Presidency University, Bengaluru

GitHub: https://github.com/vedasb2004-ux

Project: ReachInbox – Outbox Labs SDE Intern Assignment

---

**Developed as part of the Outbox Labs Software Development Engineer Internship Assignment.**
