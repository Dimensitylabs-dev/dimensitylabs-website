import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 5; // max 5 requests per minute per IP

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

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded?.split(',')[0]?.trim() || 'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const formData = await request.formData();

    const name = formData.get('fullName')?.toString().trim() || '';
    const email = formData.get('email')?.toString().trim() || '';
    const phone = formData.get('phone')?.toString().trim() || '';
    const position = formData.get('position')?.toString().trim() || '';
    const consent = formData.get('consent')?.toString() === 'true';

    // Optional fields
    const city = formData.get('city')?.toString().trim() || '';
    const college = formData.get('college')?.toString().trim() || '';
    const degree = formData.get('degree')?.toString().trim() || '';
    const graduationYear = formData.get('graduationYear')?.toString().trim() || '';
    const linkedin = formData.get('linkedin')?.toString().trim() || '';
    const portfolioUrl = formData.get('portfolioUrl')?.toString().trim() || '';
    const skills = formData.get('skills')?.toString().trim() || '';
    const introduction = formData.get('introduction')?.toString().trim() || '';
    const whyJoin = formData.get('whyJoin')?.toString().trim() || '';

    // File validation
    const resume = formData.get('resume') as File | null;

    if (!name || !email || !phone || !position) {
      return NextResponse.json(
        { error: 'Please fill in all required fields (Full Name, Email, Phone Number, Position).' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { error: 'You must confirm the consent checkbox to submit your application.' },
        { status: 400 }
      );
    }

    if (!resume || !(resume instanceof File) || resume.size === 0) {
      return NextResponse.json(
        { error: 'Please upload a valid resume file (PDF, DOC, or DOCX).' },
        { status: 400 }
      );
    }

    if (resume.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'Resume file size exceeds the 10MB limit.' },
        { status: 400 }
      );
    }

    const fileNameLower = resume.name.toLowerCase();
    const hasAllowedExtension = ALLOWED_EXTENSIONS.some((ext) => fileNameLower.endsWith(ext));
    const isMimeAllowed = ALLOWED_MIME_TYPES.includes(resume.type) || hasAllowedExtension;

    if (!hasAllowedExtension || !isMimeAllowed) {
      return NextResponse.json(
        { error: 'Invalid file format. Please upload a PDF, DOC, or DOCX file.' },
        { status: 400 }
      );
    }

    // Optional email forwarding if SMTP is configured
    const host = process.env.SMTP_HOST;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (host && user && pass) {
      try {
        const fileBuffer = Buffer.from(await resume.arrayBuffer());

        const transporter = nodemailer.createTransport({
          host,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: process.env.SMTP_SECURE === 'true',
          auth: { user, pass },
        });

        const toEmail =
          process.env.CAREERS_EMAIL ||
          process.env.CONTACT_TO_EMAIL ||
          process.env.CONTACT_EMAIL ||
          user;

        await transporter.sendMail({
          from: `"Dimensity Labs Careers" <${user}>`,
          to: toEmail,
          replyTo: email,
          subject: `[Internship Application] ${escapeHtml(position)} — ${escapeHtml(name)}`,
          html: `
            <h2>New Internship Application</h2>
            <p><strong>Position:</strong> ${escapeHtml(position)}</p>
            <p><strong>Full Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
            <p><strong>City / Location:</strong> ${escapeHtml(city || 'Not provided')}</p>
            <p><strong>College / University:</strong> ${escapeHtml(college || 'Not provided')}</p>
            <p><strong>Degree / Course:</strong> ${escapeHtml(degree || 'Not provided')}</p>
            <p><strong>Graduation / Current Year:</strong> ${escapeHtml(graduationYear || 'Not provided')}</p>
            <p><strong>LinkedIn:</strong> ${escapeHtml(linkedin || 'Not provided')}</p>
            <p><strong>Portfolio / Work URL:</strong> ${escapeHtml(portfolioUrl || 'Not provided')}</p>
            <p><strong>Skills:</strong> ${escapeHtml(skills || 'Not provided')}</p>
            <h3>Short Introduction</h3>
            <p>${escapeHtml(introduction || 'Not provided')}</p>
            <h3>Why do you want to join us?</h3>
            <p>${escapeHtml(whyJoin || 'Not provided')}</p>
          `,
          attachments: [
            {
              filename: resume.name,
              content: fileBuffer,
            },
          ],
        });
      } catch (mailError) {
        console.warn('[Careers Apply] SMTP notification failed, logging application instead:', mailError);
      }
    } else {
      console.warn(
        `[Careers Apply] SMTP not configured. Application accepted but not emailed: ${name} (${position}) — ${resume.name}. Set SMTP_HOST, SMTP_USER, SMTP_PASS, and CONTACT_TO_EMAIL (or CAREERS_EMAIL) to enable delivery.`
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Application received successfully.',
      emailed: Boolean(host && user && pass),
    });
  } catch (error) {
    console.error('Careers Application API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while submitting your application. Please try again.' },
      { status: 500 }
    );
  }
}
