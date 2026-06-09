# 🚀 Flowix Paylink System

Enterprise-grade Payment Link Generator powered by Flowix Technology.

![Node.js](https://img.shields.io/badge/Node.js-20+-green)
![Express](https://img.shields.io/badge/Express-4.x-black)
![Flowix](https://img.shields.io/badge/Flowix-Technology-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🌟 Overview

Flowix Paylink System is a modern payment link management system built to create, manage, monitor, and synchronize online payment invoices using Flowix Technology API.

This system helps businesses, developers, agencies, and digital merchants generate professional payment links that support QRIS, Virtual Account, E-Wallet, and other payment methods through a centralized admin dashboard.

Designed with a production-first approach, Flowix Paylink System focuses on:

- Reliability
- Security
- Real-Time Payment Updates
- Clean User Experience
- Simple Deployment
- Easy Integration
- Lightweight Infrastructure

---

## ✨ Core Features

### Payment Link Management

- Generate Payment Link
- Unique Invoice ID
- Real-Time Status Tracking
- Automatic Expiration
- Human Friendly Expiration Display
- Shareable Payment URL
- Custom Product Name
- Custom Amount
- Custom Invoice Duration

### Payment Experience

- Dynamic QRIS Display
- Virtual Account Display
- Payment Instructions
- Responsive Checkout Page
- Real-Time Payment Updates
- Automatic Success Detection
- Automatic Expired Detection

### Admin Dashboard

- Secure Admin Login
- Invoice Management
- Invoice Monitoring
- Payment Status Overview
- Responsive Dashboard
- Desktop Optimized Layout
- Mobile Friendly Interface

### Notification System

- Web Push Notification
- VAPID Integration
- Payment Success Alerts
- Browser Notifications

### Flowix Integration

- Deposit API Integration
- Payment Method Synchronization
- Webhook Processing
- Status Validation
- Callback Verification
- Automatic Reconciliation

---

## 🏗 Architecture

```text
Admin Dashboard
       │
       ▼
Flowix Paylink Server
       │
 ┌─────┴─────┐
 ▼           ▼
Flowix API   Webhook Listener
 ▼           ▼
Payment      Status Synchronization
Methods
```

Flowix Paylink System separates the main business logic into route and service layers to keep the codebase easier to maintain.

---

## 🛠 Tech Stack

### Backend

- Node.js
- Express.js

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript

### Storage

- JSON-Based Local Storage
- Auto-Created Data Directory

### Notification

- Service Worker
- Web Push API
- VAPID

### Integration

- Flowix Technology API

---

## 🏗 Project Structure

```bash
flowix-paylink/
│
├── server.js
│
├── routes/
│   └── api.js
│
├── services/
│   └── flowix.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── sw.js
│
├── data/
│   ├── invoices.json
│   ├── flowix-webhook-sync.json
│   └── cache/
│       └── deposit-methods.json
│
├── .env
├── .env.example
├── package.json
└── README.md
```

---

## 🔐 Security Features

- Session-Based Authentication
- Secure Cookie Support
- Webhook Signature Validation
- Input Validation
- Safe Status Transition Logic
- Duplicate Processing Protection
- Invoice Integrity Protection
- Secure Environment Configuration
- Sensitive Credential Isolation via `.env`

---

## 🚀 Production Features

- Auto Create Data Storage
- JSON-Based Persistence
- Webhook Sync Protection
- Polling Fallback System
- Real-Time Invoice Updates
- Mobile Responsive Interface
- Desktop Optimized Layout
- Low Resource Consumption
- Easy VPS Deployment

---

## ⚙️ Installation

Clone repository:

```bash
git clone https://github.com/dani-techno/flowix-paylink.git
```

Enter project directory:

```bash
cd flowix-paylink
```

Install dependencies:

```bash
npm install
```

Create environment file:

```bash
cp .env.example .env
```

Run application:

```bash
npm start
```

Or:

```bash
node server.js
```

Default server:

```text
http://localhost:3000
```

---

## 🔐 Environment Variables

Example configuration:

```env
PORT=3000

FLOWIX_API_KEY=YOUR_FLOWIX_API_KEY
FLOWIX_MERCHANT_ID=YOUR_FLOWIX_MERCHANT_ID
FLOWIX_WEBHOOK_SECRET=CHANGE_ME

ADMIN_USERNAME=admin
ADMIN_PASSWORD=change_this_password

MIN_INVOICE_AMOUNT=100

VAPID_EMAIL=admin@example.com
```

> Never commit your real `.env` file to GitHub.

---

## 🔄 Payment Flow

```text
Admin Create Invoice
          │
          ▼
Generate Payment Link
          │
          ▼
Customer Opens Invoice
          │
          ▼
Flowix Creates Deposit
          │
          ▼
Customer Completes Payment
          │
          ▼
Flowix Sends Webhook
          │
          ▼
Invoice Marked as Paid
          │
          ▼
Web Push Notification Sent
```

---

## 📡 Flowix API Integration

### Create Deposit

```http
POST /deposit
```

### Deposit Status

```http
GET /deposit/:reff_id
```

### Cancel Deposit

```http
POST /deposit/:reff_id/cancel
```

### Flowix Webhook

```http
POST /api/webhook/flowix
```

---

## 🌐 Use Cases

- Payment Link Generator
- Digital Product Sales
- Donation Collection
- Agency Billing
- Freelance Invoice
- Manual Payment Collection
- Membership Payment
- Subscription Payment
- Online Store Checkout

---

<!--## 🖥 Screenshots

Place screenshots inside:

```text
docs/screenshots/
```

Recommended files:

```text
docs/screenshots/banner.png
docs/screenshots/admin-dashboard.png
docs/screenshots/invoice-page.png
docs/screenshots/success-invoice.png
```

Then add them to this README:

```md
![Flowix Paylink](docs/screenshots/banner.png)
```

---

-->

## 🚀 Deployment

Supported platforms:

- VPS Ubuntu
- Railway
- Render
- DigitalOcean
- Contabo
- Hostinger VPS
- cPanel Node.js App
- Dedicated Server

Recommended production process manager:

```bash
npm install -g pm2
pm2 start server.js --name flowix-paylink
pm2 save
```

---

## 🗺 Roadmap

- Multi Admin Support
- Multi Merchant Support
- Email Notifications
- WhatsApp Notifications
- Telegram Notifications
- Analytics Dashboard
- Export Reports
- API Access

---

## 📚 Ecosystem

### Flowix Technology

https://flowix.web.id

### Repository

https://github.com/dani-techno/flowix-paylink

---

## 🤝 Services

Available professional services:

- Website Development
- PPOB Development
- Topup Website
- Telegram Bot
- WhatsApp Bot
- Payment Gateway Integration
- API Integration
- Web Automation
- Bug Fixing
- Fullstack Development

---

## ⭐ Support

If this project helps you:

- Star this repository
- Fork this repository
- Share with others

---

## 📄 License

MIT License

Copyright (c) 2026 Inovixa Technologies
