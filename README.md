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

1. The user composes
