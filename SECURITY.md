# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| Latest | ✅ |

## Reporting a Vulnerability

Please do not create public GitHub issues for security vulnerabilities.

Report security issues privately to:

```text
security@inovixa.web.id
```

Please include:

- Vulnerability description
- Steps to reproduce
- Affected endpoint or file
- Possible impact
- Suggested mitigation, if available

## Security Guidelines

Before deploying this project, make sure to:

- Change all default credentials
- Use strong admin password
- Keep `.env` private
- Enable HTTPS in production
- Validate Flowix webhook signature
- Use secure reverse proxy configuration
- Restrict server access when possible
- Rotate API credentials if leaked

## Sensitive Data

Never commit:

- `.env`
- API keys
- Merchant credentials
- Session secrets
- Webhook secrets
- Private keys
- Production logs containing customer data
