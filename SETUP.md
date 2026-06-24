# Quantum Cure™ — Premium E-Commerce Setup Guide

## Environment Setup

1. Copy `.env.example` to `.env.local`
2. Fill in all required environment variables

## Supabase Setup

1. Create a Supabase project
2. Run the schema from `src/lib/supabase/schema.sql` in Supabase SQL Editor
3. Enable Email Auth in Authentication > Providers
4. Create an admin user:
   - Go to Authentication > Users
   - Click "Invite user" with your admin email
   - Set a secure password
5. Copy your project URL and anon key to `.env.local`

## Stripe Setup

1. Create a Stripe account
2. Get publishable key (pk_...) and secret key (sk_...)
3. Set up a webhook endpoint pointing to: `https://yourdomain.com/api/webhook`
4. Add the webhook signing secret to `.env.local`

## Resend (Email) Setup

1. Create a Resend account
2. Verify your domain
3. Get your API key
4. Add to `.env.local`

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```

## Hostinger VPS Deployment

1. Set up Node.js 20+ on your VPS
2. Clone the repository
3. Copy `.env.example` to `.env` and fill all values
4. Run `npm install`
5. Run `npm run build`
6. Install PM2: `npm install -g pm2`
7. Start with PM2: `pm2 start npm --name "quantum-cure" -- start`
8. Set up NGINX as reverse proxy (see below)

### NGINX Config

```nginx
server {
    listen 80;
    server_name quantumcure.com www.quantumcure.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

9. Install SSL with Certbot: `certbot --nginx -d quantumcure.com -d www.quantumcure.com`
