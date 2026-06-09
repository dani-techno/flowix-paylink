# API Reference

This document describes the internal endpoints used by Flowix Paylink System.

## Invoice

### Create Invoice

```http
POST /api/invoices
```

Creates a new invoice and payment link.

### Get Invoice

```http
GET /api/invoices/:invoice_id
```

Returns invoice detail.

### List Invoices

```http
GET /api/invoices
```

Returns invoice list for admin dashboard.

### Refresh Invoice Status

```http
POST /api/invoices/:invoice_id/sync
```

Checks latest payment status from Flowix.

---

## Payment Method

### Get Payment Methods

```http
GET /api/payment-methods
```

Returns available payment methods from cache or Flowix API.

---

## Webhook

### Flowix Webhook

```http
POST /api/webhook/flowix
```

Receives payment status callbacks from Flowix Technology.

Expected behavior:

- Validate signature
- Parse event payload
- Match invoice reference
- Update invoice safely
- Prevent duplicate processing
- Return HTTP 200 quickly

---

## Notification

### Subscribe Push Notification

```http
POST /api/push/subscribe
```

Stores browser push subscription.

### Send Test Notification

```http
POST /api/push/test
```

Sends test notification to registered browser.
