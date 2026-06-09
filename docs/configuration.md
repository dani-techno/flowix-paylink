# Configuration

Flowix Paylink System uses `.env` for runtime configuration.

## Required Variables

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

## Important Notes

- `.env` must not be committed to GitHub
- Use `.env.example` as public template only
- Change default admin password before production
- Use strong webhook secret
- Use HTTPS for live deployment
