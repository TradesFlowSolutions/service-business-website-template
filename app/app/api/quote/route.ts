
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { Resend } from 'resend';

const prisma = new PrismaClient();
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Handle different form types
    const formType = body.type || 'quote'; // 'free-estimate', 'color-consultation', or 'quote'
    
    // Common fields
    const { name, email, phone, address, message } = body;

    // Basic validation
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required' },
        { status: 400 }
      );
    }

    // Save to database (you may need to update your database schema to accommodate all fields)
    const quoteRequest = await prisma.quoteRequest.create({
      data: {
        name: name?.trim() ?? '',
        email: email?.trim() ?? '',
        phone: phone?.trim() ?? '',
        address: address?.trim() ?? '',
        serviceType: body.serviceType || body.projectType || 'Not specified',
        projectSize: body.projectSize || '',
        timeframe: body.timeframe || '',
        message: message?.trim() ?? '',
      },
    });

    // Send email notification based on form type
    try {
      if (formType === 'free-estimate') {
        await sendFreeEstimateEmail(body);
      } else if (formType === 'color-consultation') {
        await sendColorConsultationEmail(body);
      } else {
        await sendGeneralQuoteEmail(body);
      }
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError);
      // Don't fail the entire request if email fails
    }

    const responseMessage = formType === 'color-consultation' 
      ? 'Thank you for your color consultation request! We will contact you to schedule your appointment.'
      : 'Thank you for your quote request! We will contact you within 24 hours to schedule a free estimate.';

    return NextResponse.json(
      { 
        success: true, 
        message: responseMessage,
        id: quoteRequest?.id 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Quote request error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

async function sendFreeEstimateEmail(data: any) {
  const { name, email, phone, address, projectType, projectSize, timeframe, message } = data;
  
  await resend.emails.send({
    from: 'Happy Homes Website <noreply@happyhomespainting.net>',
    to: ['raphael@happyhomespainting.net'],
    subject: `🏠 New Free Estimate Request - ${projectType || 'Painting Project'}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>New Free Estimate Request</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; padding: 30px; border-radius: 10px; margin-bottom: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">🏠 New Free Estimate Request</h1>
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
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
                <td style="padding: 8px 0;"><a href="tel:${phone}" style="color: #2563eb; text-decoration: none;">${phone}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Address:</td>
                <td style="padding: 8px 0;">${address || 'Not provided'}</td>
              </tr>
            </table>
          </div>

          <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #2563eb; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">🎨 Project Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 120px;">Project Type:</td>
                <td style="padding: 8px 0;">${projectType || 'Not specified'}</td>
              </tr>
              ${projectSize ? `
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Project Size:</td>
                <td style="padding: 8px 0;">${projectSize}</td>
              </tr>
              ` : ''}
              ${timeframe ? `
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Timeframe:</td>
                <td style="padding: 8px 0;">${timeframe}</td>
              </tr>
              ` : ''}
            </table>
          </div>

          ${message ? `
          <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #2563eb; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">💬 Additional Details</h2>
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #2563eb;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          ` : ''}

          <div style="background: #fef3c7; padding: 20px; border-radius: 10px; border-left: 4px solid #f59e0b; margin-bottom: 20px;">
            <h3 style="color: #92400e; margin-top: 0; font-size: 16px;">⏰ Quick Actions</h3>
            <p style="margin: 5px 0; color: #92400e;">
              • Reply to customer: <a href="mailto:${email}?subject=Re: Your free estimate request" style="color: #2563eb; text-decoration: none;">${email}</a><br>
              • Call customer: <a href="tel:${phone}" style="color: #2563eb; text-decoration: none;">${phone}</a><br>
              • Schedule estimate for: ${address || 'Address not provided'}<br>
              • Submission time: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST
            </p>
          </div>

          <div style="text-align: center; color: #6b7280; font-size: 14px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p>This email was automatically generated from your Happy Homes Painting website free estimate form.</p>
          </div>
        </body>
      </html>
    `,
    text: `
NEW FREE ESTIMATE REQUEST

Contact Information:
- Name: ${name}
- Email: ${email}
- Phone: ${phone}
- Address: ${address || 'Not provided'}

Project Details:
- Project Type: ${projectType || 'Not specified'}
- Project Size: ${projectSize || 'Not specified'}
- Timeframe: ${timeframe || 'Not specified'}

Additional Details:
${message || 'None provided'}

Submission Time: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST

Reply to customer: ${email}
    `
  });
}

async function sendColorConsultationEmail(data: any) {
  const { name, email, phone, address, roomTypes, currentColors, preferredStyle, colorPreferences, inspiration, consultationType, message } = data;
  
  await resend.emails.send({
    from: 'Happy Homes Website <noreply@happyhomespainting.net>',
    to: ['raphael@happyhomespainting.net'],
    subject: `🎨 New Color Consultation Request - ${consultationType || 'Consultation'}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>New Color Consultation Request</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #7c3aed, #5b21b6); color: white; padding: 30px; border-radius: 10px; margin-bottom: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">🎨 New Color Consultation Request</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">From your Happy Homes Painting website</p>
          </div>
          
          <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #7c3aed; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">📞 Contact Information</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 120px;">Name:</td>
                <td style="padding: 8px 0;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Email:</td>
                <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #7c3aed; text-decoration: none;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
                <td style="padding: 8px 0;"><a href="tel:${phone}" style="color: #7c3aed; text-decoration: none;">${phone}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Address:</td>
                <td style="padding: 8px 0;">${address || 'Not provided'}</td>
              </tr>
            </table>
          </div>

          <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #7c3aed; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">🎨 Consultation Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 140px;">Consultation Type:</td>
                <td style="padding: 8px 0;">${consultationType || 'Not specified'}</td>
              </tr>
              ${roomTypes ? `
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Rooms to Paint:</td>
                <td style="padding: 8px 0;">${roomTypes}</td>
              </tr>
              ` : ''}
              ${currentColors ? `
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Current Colors:</td>
                <td style="padding: 8px 0;">${currentColors}</td>
              </tr>
              ` : ''}
              ${preferredStyle ? `
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Preferred Style:</td>
                <td style="padding: 8px 0;">${preferredStyle}</td>
              </tr>
              ` : ''}
            </table>
          </div>

          ${colorPreferences ? `
          <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #7c3aed; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">🎨 Color Preferences</h2>
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #7c3aed;">
              ${colorPreferences.replace(/\n/g, '<br>')}
            </div>
          </div>
          ` : ''}

          ${inspiration ? `
          <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #7c3aed; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">✨ Inspiration & Goals</h2>
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #7c3aed;">
              ${inspiration.replace(/\n/g, '<br>')}
            </div>
          </div>
          ` : ''}

          ${message ? `
          <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #7c3aed; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">💬 Additional Notes</h2>
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #7c3aed;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          ` : ''}

          <div style="background: #fef3c7; padding: 20px; border-radius: 10px; border-left: 4px solid #f59e0b; margin-bottom: 20px;">
            <h3 style="color: #92400e; margin-top: 0; font-size: 16px;">⏰ Quick Actions</h3>
            <p style="margin: 5px 0; color: #92400e;">
              • Reply to customer: <a href="mailto:${email}?subject=Re: Your color consultation request" style="color: #7c3aed; text-decoration: none;">${email}</a><br>
              • Call customer: <a href="tel:${phone}" style="color: #7c3aed; text-decoration: none;">${phone}</a><br>
              • Schedule ${consultationType || 'consultation'} for: ${address || 'Address not provided'}<br>
              • Submission time: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST
            </p>
          </div>

          <div style="text-align: center; color: #6b7280; font-size: 14px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p>This email was automatically generated from your Happy Homes Painting website color consultation form.</p>
          </div>
        </body>
      </html>
    `,
    text: `
NEW COLOR CONSULTATION REQUEST

Contact Information:
- Name: ${name}
- Email: ${email}
- Phone: ${phone}
- Address: ${address || 'Not provided'}

Consultation Details:
- Consultation Type: ${consultationType || 'Not specified'}
- Rooms to Paint: ${roomTypes || 'Not specified'}
- Current Colors: ${currentColors || 'Not specified'}
- Preferred Style: ${preferredStyle || 'Not specified'}

Color Preferences:
${colorPreferences || 'None provided'}

Inspiration & Goals:
${inspiration || 'None provided'}

Additional Notes:
${message || 'None provided'}

Submission Time: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST

Reply to customer: ${email}
    `
  });
}

async function sendGeneralQuoteEmail(data: any) {
  const { name, email, phone, address, serviceType, projectSize, timeframe, message } = data;
  
  await resend.emails.send({
    from: 'Happy Homes Website <noreply@happyhomespainting.net>',
    to: ['raphael@happyhomespainting.net'],
    subject: `💼 New Quote Request - ${serviceType || 'Painting Service'}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>New Quote Request</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; padding: 30px; border-radius: 10px; margin-bottom: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">💼 New Quote Request</h1>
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
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
                <td style="padding: 8px 0;"><a href="tel:${phone}" style="color: #2563eb; text-decoration: none;">${phone}</a></td>
              </tr>
              ${address ? `
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Address:</td>
                <td style="padding: 8px 0;">${address}</td>
              </tr>
              ` : ''}
            </table>
          </div>

          <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #2563eb; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">🎨 Service Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 120px;">Service Type:</td>
                <td style="padding: 8px 0;">${serviceType || 'Not specified'}</td>
              </tr>
              ${projectSize ? `
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Project Size:</td>
                <td style="padding: 8px 0;">${projectSize}</td>
              </tr>
              ` : ''}
              ${timeframe ? `
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Timeframe:</td>
                <td style="padding: 8px 0;">${timeframe}</td>
              </tr>
              ` : ''}
            </table>
          </div>

          ${message ? `
          <div style="background: #f8fafc; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
            <h2 style="color: #2563eb; margin-top: 0; font-size: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">💬 Message</h2>
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #2563eb;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          ` : ''}

          <div style="background: #fef3c7; padding: 20px; border-radius: 10px; border-left: 4px solid #f59e0b; margin-bottom: 20px;">
            <h3 style="color: #92400e; margin-top: 0; font-size: 16px;">⏰ Quick Actions</h3>
            <p style="margin: 5px 0; color: #92400e;">
              • Reply to customer: <a href="mailto:${email}?subject=Re: Your quote request" style="color: #2563eb; text-decoration: none;">${email}</a><br>
              • Call customer: <a href="tel:${phone}" style="color: #2563eb; text-decoration: none;">${phone}</a><br>
              • Submission time: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST
            </p>
          </div>

          <div style="text-align: center; color: #6b7280; font-size: 14px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p>This email was automatically generated from your Happy Homes Painting website quote form.</p>
          </div>
        </body>
      </html>
    `,
    text: `
NEW QUOTE REQUEST

Contact Information:
- Name: ${name}
- Email: ${email}
- Phone: ${phone}
- Address: ${address || 'Not provided'}

Service Details:
- Service Type: ${serviceType || 'Not specified'}
- Project Size: ${projectSize || 'Not specified'}
- Timeframe: ${timeframe || 'Not specified'}

Message:
${message || 'None provided'}

Submission Time: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST

Reply to customer: ${email}
    `
  });
}
