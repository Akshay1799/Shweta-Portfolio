import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  budget: z.string().min(1),
  projectType: z.string().min(1),
  message: z.string().min(10),
  timeline: z.string().min(1)
});

const ownerEmail = process.env.CONTACT_RECIPIENT || 'shwetaladne@gmail.com';
const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;

function buildTransport() {
  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    throw new Error('SMTP environment variables are not configured. Please set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS.');
  }

  return nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });
}

export async function POST(request: Request) {
  let payload;

  try {
    payload = await request.json();
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parseResult = contactSchema.safeParse(payload);
  if (!parseResult.success) {
    return NextResponse.json({ error: 'Validation failed.', details: parseResult.error.format() }, { status: 400 });
  }

  const data = parseResult.data;

  try {
    const transporter = buildTransport();

    const ownerMessage = `New inquiry from ${data.name} (${data.email})\n\nCompany: ${data.company || 'N/A'}\nProject Type: ${data.projectType}\nBudget: ${data.budget}\nTimeline: ${data.timeline}\n\nMessage:\n${data.message}`;

    await transporter.sendMail({
      from: `Portfolio Contact <${smtpUser}>`,
      to: ownerEmail,
      subject: `New inquiry from ${data.name}`,
      text: ownerMessage,
      html: `<p><strong>Name:</strong> ${data.name}</p>
             <p><strong>Email:</strong> ${data.email}</p>
             <p><strong>Company:</strong> ${data.company || 'N/A'}</p>
             <p><strong>Project Type:</strong> ${data.projectType}</p>
             <p><strong>Budget:</strong> ${data.budget}</p>
             <p><strong>Timeline:</strong> ${data.timeline}</p>
             <p><strong>Message:</strong><br/>${data.message.replace(/\n/g, '<br/>')}</p>`
    });

    await transporter.sendMail({
      from: `Shweta Ladne <${smtpUser}>`,
      to: data.email,
      subject: 'Thanks for reaching out to Shweta Ladne',
      text: `Hi ${data.name},\n\nThank you for your project inquiry. I have received your request and will review the details shortly.\n\nBest regards,\nShweta Ladne`,
      html: `<p>Hi ${data.name},</p>
             <p>Thank you for your project inquiry. I have received your request and will review the details shortly.</p>
             <p>Best regards,<br/>Shweta Ladne</p>`
    });

    return NextResponse.json({ message: 'Inquiry sent successfully.' });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({ error: 'Unable to send inquiry at this time. Please try again later.' }, { status: 500 });
  }
}
