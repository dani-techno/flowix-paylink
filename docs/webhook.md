# Webhook Guide

Flowix Paylink System uses webhook callbacks from Flowix Technology to update invoice status automatically.

## Webhook Endpoint

```http
POST /api/webhook/flowix
```

## Recommended Rules

- Always verify webhook signature
- Do not trust redirect URL as payment confirmation
- Match callback reference with local invoice
- Update only valid pending invoices
- Prevent duplicate status update
- Return HTTP 200 quickly after processing

## Status Flow

```text
pending -> paid
pending -> expired
pending -> canceled
```

Terminal status must not be overwritten by unsafe callbacks.

## Security

Keep webhook secret private:

```env
FLOWIX_WEBHOOK_SECRET=CHANGE_ME
```

Never expose webhook secret in frontend code.
