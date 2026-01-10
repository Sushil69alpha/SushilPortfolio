# Email Setup Guide

The contact form is configured to send emails to **8618sushilkumar@gmail.com**.

## Setup Options

### Option 1: Gmail SMTP (Recommended for Testing)

1. **Enable 2-Step Verification** on your Google Account
   - Go to: https://myaccount.google.com/security
   - Enable 2-Step Verification if not already enabled

2. **Generate an App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Enter "Portfolio Contact Form"
   - Copy the generated 16-character password

3. **Create `.env.local` file** in the root directory:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-character-app-password
   RECIPIENT_EMAIL=8618sushilkumar@gmail.com
   ```

4. **Restart your development server** after adding the environment variables

### Option 2: Resend API (Recommended for Production)

1. **Sign up at Resend**: https://resend.com
2. **Get your API key** from the dashboard
3. **Create `.env.local` file**:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   RECIPIENT_EMAIL=8618sushilkumar@gmail.com
   ```

4. Update `app/api/contact/route.ts` to use Resend instead of Nodemailer

### Option 3: Other Email Services

You can use any SMTP service (SendGrid, Mailgun, etc.) by updating the SMTP configuration in `.env.local`.

## Testing

1. Start your development server: `npm run dev`
2. Navigate to the Contact section
3. Fill out and submit the form
4. Check your email inbox at **8618sushilkumar@gmail.com**

## Troubleshooting

- **"Email service not configured"**: Make sure `.env.local` exists and has the correct variables
- **"Failed to send email"**: Check your SMTP credentials and ensure 2-Step Verification is enabled (for Gmail)
- **Network errors**: Check your internet connection and firewall settings

## Security Notes

- Never commit `.env.local` to version control (it's already in `.gitignore`)
- Use App Passwords, not your regular Gmail password
- For production, consider using a dedicated email service like Resend or SendGrid


