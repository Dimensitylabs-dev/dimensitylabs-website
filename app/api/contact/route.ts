import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// --- Simple in-memory rate limiter ---
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 3; // max 3 requests per minute per IP

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

// --- Input sanitization ---
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// --- Email format validation ---
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    // Rate limiting
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded?.split(',')[0]?.trim() || 'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, company, projectType, budget, timeline, source, message, ref } = body;

    // Validate required fields
    if (!name || !email || !projectType || !budget || !timeline || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Validate field lengths
    if (
      name.length > 200 ||
      email.length > 254 ||
      (company && company.length > 200) ||
      projectType.length > 200 ||
      String(budget).length > 100 ||
      String(timeline).length > 100 ||
      (source && String(source).length > 100) ||
      (ref && String(ref).length > 100) ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: 'One or more fields exceed maximum length' },
        { status: 400 }
      );
    }

    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.CONTACT_TO_EMAIL
    ) {
      console.error('Contact form misconfigured: missing SMTP or CONTACT_TO_EMAIL env');
      return NextResponse.json(
        { error: 'Contact form is temporarily unavailable. Please email business@dimensitylabs.dev.' },
        { status: 503 }
      );
    }

    // Sanitize all inputs for HTML email
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company || 'N/A');
    const safeProjectType = escapeHtml(projectType);
    const safeBudget = escapeHtml(budget);
    const safeTimeline = escapeHtml(timeline);
    const safeSource = escapeHtml(source || 'N/A');
    const safeRef = escapeHtml(ref || 'N/A');
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Send notification email to team
    const mailOptions = {
      from: `"${safeName}" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `New Contact Form Submission — ${safeProjectType}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Project Type:</strong> ${safeProjectType}</p>
        <p><strong>Budget:</strong> ${safeBudget}</p>
        <p><strong>Timeline:</strong> ${safeTimeline}</p>
        <p><strong>Source:</strong> ${safeSource}</p>
        <p><strong>Referral:</strong> ${safeRef}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    // Send auto-reply confirmation to sender
    const autoReplyOptions = {
      from: `"Dimensity Labs" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'We received your message — Dimensity Labs',
      html: `
        <h2>Thanks for reaching out, ${safeName}!</h2>
        <p>We've received your message and will get back to you within 1–2 business days.</p>
        <p>Here's a summary of what you sent:</p>
        <ul>
          <li><strong>Project Type:</strong> ${safeProjectType}</li>
          <li><strong>Budget:</strong> ${safeBudget}</li>
          <li><strong>Timeline:</strong> ${safeTimeline}</li>
          <li><strong>Message:</strong> ${safeMessage}</li>
        </ul>
        <br />
        <p>Best regards,<br />The Dimensity Labs Team</p>
        <p style="color: #888; font-size: 12px;">This is an automated confirmation. Please do not reply to this email.</p>
      `,
    };

    await transporter.sendMail(autoReplyOptions);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
