import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Send email using a service
    // Option 1: Using Resend (recommended - add to .env: RESEND_API_KEY)
    // Option 2: Using Nodemailer with SMTP
    // Option 3: Using EmailJS (client-side)
    
    // For now, we'll use a simple approach with Nodemailer
    // You'll need to install: npm install nodemailer
    // And set environment variables in .env.local:
    // SMTP_HOST=smtp.gmail.com
    // SMTP_PORT=587
    // SMTP_USER=your-email@gmail.com
    // SMTP_PASS=your-app-password
    // RECIPIENT_EMAIL=8618sushilkumar@gmail.com

    const recipientEmail = '8618sushilkumar@gmail.com'
    const smtpHost = process.env.SMTP_HOST
    const smtpPort = process.env.SMTP_PORT
    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS

    if (!smtpHost || !smtpUser || !smtpPass) {
      // Fallback: Log to console in development, or use a service like Resend
      console.log('Email would be sent:', {
        to: recipientEmail,
        from: email,
        subject: `Portfolio Contact: ${name}`,
        message,
      })

      // In production, you should set up proper email service
      // For now, return success but log the email
      return NextResponse.json(
        { 
          success: true, 
          message: 'Email service not configured. Please set up SMTP or use Resend API.',
          note: 'Check server logs for email details'
        },
        { status: 200 }
      )
    }

    // Use Nodemailer if configured
    const nodemailer = require('nodemailer')
    
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort || '587'),
      secure: false, // true for 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    const mailOptions = {
      from: `"${name}" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: email,
      subject: `Portfolio Contact Form: ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #22d3ee;">New Contact Form Submission</h2>
          <div style="background: #1a1a2e; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong style="color: #22d3ee;">Name:</strong> <span style="color: #e0e7ff;">${name}</span></p>
            <p><strong style="color: #22d3ee;">Email:</strong> <span style="color: #e0e7ff;">${email}</span></p>
            <p><strong style="color: #22d3ee;">Message:</strong></p>
            <p style="color: #e0e7ff; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="color: #888; font-size: 12px;">This email was sent from your portfolio contact form.</p>
        </div>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${name}
        Email: ${email}
        
        Message:
        ${message}
      `,
    }

    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      { success: true, message: 'Email sent successfully!' },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    )
  }
}

