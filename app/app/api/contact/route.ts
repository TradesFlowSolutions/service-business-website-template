
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { Resend } from 'resend';

const prisma = new PrismaClient();
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Save to database
    const contactSubmission = await prisma.contactSubmission.create({
      data: {
        name: name?.trim() ?? '',
        email: email?.trim() ?? '',
        phone: phone?.trim() ?? '',
        service: service ?? '',
        message: message?.trim() ?? '',
      },
    });

    // Send email notification to Andrew
    try {
      await resend.emails.send({
        from: 'Happy Homes Website <noreply@happyhomespainting.net>',
        to: ['raphael@happyhomespainting.net'],
        subject: `New Contact Form Submission - ${service || 'General Inquiry'}`,
        html: `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="utf-8">
              <title>New Contact Form Submission</title>
            </head>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
              <div style="background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; padding: 30px; border-radius: 10px; margin-bottom: 30px; text-align: center;">
                <h1 style="margin: 0; font-size: 24px;">🏠 New Contact Form Submission</h1>
                <p style="margin: 10px 0 0 0; opacity: 0.9;">From your Happy Homes Painting website</p>
              </div>
              
              <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
                <h2 style="color: #2563eb; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">📞 Contact Information</h2>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 8px 0; font-weight: bold; width: 120px;">Name:</td>
                    <td style="padding: 8px 0;">${name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Email:</td>
                    <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">${email}</a></td>
                  </tr>
                  ${phone ? `
                  <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
                    <td style="padding: 8px 0;"><a href="tel:${phone}" style="color: #2563eb; text-decoration: none;">${phone}</a></td>
                  </tr>
                  ` : ''}
                  ${service ? `
                  <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Service:</td>
                    <td style="padding: 8px 0;">${service}</td>
                  </tr>
                  ` : ''}
                </table>
              </div>

              <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
                <h2 style="color: #2563eb; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">💬 Message</h2>
                <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #2563eb;">
                  ${message.replace(/\n/g, '<br>')}
                </div>
              </div>

              <div style="background: #fef3c7; padding: 20px; border-radius: 10px; border-left: 4px solid #f59e0b; margin-bottom: 20px;">
                <h3 style="color: #92400e; margin-top: 0; font-size: 16px;">⏰ Quick Actions</h3>
                <p style="margin: 5px 0; color: #92400e;">
                  • Reply to customer: <a href="mailto:${email}?subject=Re: Your inquiry to Happy Homes Painting" style="color: #2563eb; text-decoration: none;">${email}</a><br>
                  • Call customer: <a href="tel:${phone || ''}" style="color: #2563eb; text-decoration: none;">${phone || 'No phone provided'}</a><br>
                  • Submission time: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST
                </p>
              </div>

              <div style="text-align: center; color: #6b7280; font-size: 14px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                <p>This email was automatically generated from your Happy Homes Painting website contact form.</p>
              </div>
            </body>
          </html>
        `,
        text: `
NEW CONTACT FORM SUBMISSION

Contact Information:
- Name: ${name}
- Email: ${email}
- Phone: ${phone || 'Not provided'}
- Service: ${service || 'General Inquiry'}

Message:
${message}

Submission Time: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST

Reply to customer: ${email}
        `
      });
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError);
      // Don't fail the entire request if email fails
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Thank you for your inquiry! We will get back to you within 24 hours.',
        id: contactSubmission?.id 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
