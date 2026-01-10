# EmailJS Setup - Quick Guide

EmailJS is configured to send emails to **8618sushilkumar@gmail.com**. Follow these simple steps:

## Step 1: Create EmailJS Account

1. Go to https://www.emailjs.com/
2. Sign up for a free account (free tier allows 200 emails/month)
3. Verify your email address

## Step 2: Create Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email provider)
4. Connect your Gmail account (8618sushilkumar@gmail.com)
5. Copy the **Service ID** (e.g., `service_xxxxxxx`)

## Step 3: Create Email Template

1. Go to **Email Templates** in EmailJS dashboard
2. Click **Create New Template**
3. Use this template:

```
Subject: Portfolio Contact: {{from_name}}

New message from your portfolio contact form:

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
Reply to: {{from_email}}
```

4. Set **To Email** to: `8618sushilkumar@gmail.com`
5. Set **From Name** to: `Portfolio Contact Form`
6. Copy the **Template ID** (e.g., `template_xxxxxxx`)

## Step 4: Get Public Key

1. Go to **Account** > **General** in EmailJS dashboard
2. Copy your **Public Key** (e.g., `xxxxxxxxxxxxx`)

## Step 5: Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your-service-id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your-template-id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your-public-key
```

**Example:**
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_portfolio123
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_abc123
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=abcdefghijklmnop
```

## Step 6: Restart Development Server

After adding the environment variables:

```bash
npm run dev
```

## Testing

1. Fill out the contact form on your portfolio
2. Submit the form
3. Check your email at **8618sushilkumar@gmail.com**

## Troubleshooting

- **"Failed to send message"**: Check that all environment variables are set correctly
- **"Service not found"**: Verify your Service ID is correct
- **"Template not found"**: Verify your Template ID is correct
- **No emails received**: Check spam folder and verify EmailJS service is connected

## Free Tier Limits

- 200 emails per month (free tier)
- Perfect for portfolio websites
- Upgrade available if needed

## Security

- Public Key is safe to expose (it's public)
- Service and Template IDs are also safe
- EmailJS handles all email sending securely


