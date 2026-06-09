# Deployment Guide

## Requirements

- Node.js 20+
- npm
- Flowix API Key
- Flowix Merchant ID
- Flowix Webhook Secret
- Domain with HTTPS for production

## Basic Deployment

Install dependencies:

```bash
npm install
```

Create environment file:

```bash
cp .env.example .env
```

Edit `.env`:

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

Run server:

```bash
npm start
```

## PM2 Deployment

Install PM2:

```bash
npm install -g pm2
```

Start app:

```bash
pm2 start server.js --name flowix-paylink
```

Save process:

```bash
pm2 save
```

Enable startup:

```bash
pm2 startup
```

## Reverse Proxy

Recommended to use Nginx or Apache reverse proxy with HTTPS.

## Production Checklist

- Change admin password
- Use HTTPS
- Set secure webhook URL
- Keep `.env` private
- Do not commit real credentials
- Test invoice creation
- Test webhook callback
- Test expired invoice flow
- Test paid invoice notification
