# Architecture

Flowix Paylink System uses a lightweight Node.js and Express.js architecture designed for simplicity, reliability, and easy deployment.

## High-Level Flow

```text
Admin Dashboard
       │
       ▼
Create Invoice
       │
       ▼
Flowix Paylink Server
       │
       ▼
Flowix Deposit API
       │
       ▼
Customer Payment Page
       │
       ▼
Flowix Webhook
       │
       ▼
Invoice Status Update
       │
       ▼
Admin Notification
```

## Main Components

### Admin Dashboard

Used to create and monitor invoices.

### Invoice Page

Public checkout page accessed by customers.

### Flowix Service

Handles communication with Flowix Technology API.

### API Routes

Handles invoice creation, status check, webhook, and payment method data.

### Webhook Listener

Receives payment status update from Flowix.

### JSON Storage

Stores invoice data and sync metadata without requiring a database.

## Reliability Strategy

- Webhook as primary status update
- Polling as fallback status checker
- Safe status transition
- Duplicate webhook protection
- Auto-created data files
