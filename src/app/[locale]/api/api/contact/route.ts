import { NextRequest, NextResponse } from 'next/server'
import { contactFormSchema, type ContactFormData } from '@/lib/validations/contact'

// Email service configuration (would be replaced with actual email service)
interface EmailService {
  sendEmail: (to: string, subject: string, html: string) => Promise<void>
}

// Mock email service - replace with actual service like SendGrid, Nodemailer, etc.
const emailService: EmailService = {
  async sendEmail(to: string, subject: string, html: string) {
    // In production, this would send actual emails
    console.log('Email sent to:', to)
    console.log('Subject:', subject)
    console.log('HTML:', html)
    
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000))
  }
}

function generateEmailTemplate(data: ContactFormData): string {
  const urgencyColors = {
    low: '#10B981',
    medium: '#F59E0B', 
    high: '#EF4444'
  }

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Contact Form Submission</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #555; }
        .value { margin-top: 5px; }
        .urgency { 
          display: inline-block; 
          padding: 4px 8px; 
          border-radius: 4px; 
          color: white; 
          font-size: 12px; 
          font-weight: bold;
          background-color: ${urgencyColors[data.urgency]};
        }
        .message-box { 
          background-color: #f8f9fa; 
          padding: 15px; 
          border-radius: 8px; 
          border-left: 4px solid #007bff; 
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>New Contact Form Submission</h2>
          <p>Received: ${new Date().toLocaleString()}</p>
          <span class="urgency">${data.urgency.toUpperCase()} PRIORITY</span>
        </div>

        <div class="field">
          <div class="label">Name:</div>
          <div class="value">${data.name}</div>
        </div>

        <div class="field">
          <div class="label">Email:</div>
          <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
        </div>

        ${data.phone ? `
        <div class="field">
          <div class="label">Phone:</div>
          <div class="value"><a href="tel:${data.phone}">${data.phone}</a></div>
        </div>
        ` : ''}

        <div class="field">
          <div class="label">Inquiry Type:</div>
          <div class="value">${data.inquiryType}</div>
        </div>

        ${data.program ? `
        <div class="field">
          <div class="label">Program:</div>
          <div class="value">${data.program}</div>
        </div>
        ` : ''}

        <div class="field">
          <div class="label">Preferred Contact:</div>
          <div class="value">${data.preferredContact}</div>
        </div>

        ${data.bestTimeToCall ? `
        <div class="field">
          <div class="label">Best Time to Call:</div>
          <div class="value">${data.bestTimeToCall}</div>
        </div>
        ` : ''}

        <div class="field">
          <div class="label">Subject:</div>
          <div class="value">${data.subject}</div>
        </div>

        <div class="field">
          <div class="label">Message:</div>
          <div class="message-box">${data.message.replace(/\n/g, '<br>')}</div>
        </div>

        <div class="field">
          <div class="label">Newsletter Subscription:</div>
          <div class="value">${data.newsletter ? 'Yes' : 'No'}</div>
        </div>

        <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
        
        <p style="font-size: 12px; color: #666;">
          This message was sent from the Welfare Team contact form. 
          Please respond within the indicated urgency timeframe.
        </p>
      </div>
    </body>
    </html>
  `
}

function generateConfirmationEmail(data: ContactFormData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Thank you for contacting The Welfare Team</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #007bff; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; text-align: center; }
        .content { padding: 20px 0; }
        .footer { background-color: #f8f9fa; padding: 15px; border-radius: 8px; margin-top: 20px; font-size: 14px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>Thank You for Contacting Us!</h2>
        </div>

        <div class="content">
          <p>Dear ${data.name},</p>
          
          <p>Thank you for reaching out to The Welfare Team. We have received your message regarding "${data.subject}" and will respond to your ${data.inquiryType} inquiry as soon as possible.</p>
          
          <p><strong>What happens next?</strong></p>
          <ul>
            <li>We will review your message within 24 hours</li>
            <li>A team member will contact you via your preferred method: ${data.preferredContact}</li>
            <li>For urgent matters, we prioritize responses within the same business day</li>
          </ul>

          ${data.program ? `<p>We noticed you're interested in our <strong>${data.program}</strong> program. We'll make sure to connect you with the right specialist.</p>` : ''}

          <p>If you have any immediate concerns or need to update your inquiry, please don't hesitate to call us directly.</p>

          <p>Best regards,<br>The Welfare Team</p>
        </div>

        <div class="footer">
          <p><strong>The Welfare Team Inc.</strong></p>
          <p>Email: info@thewelfareteaminc.org | Phone: (555) 123-4567</p>
          <p>This is an automated confirmation. Please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate the form data
    const validatedData = contactFormSchema.parse(body)
    
    // Generate emails
    const adminEmailHtml = generateEmailTemplate(validatedData)
    const confirmationEmailHtml = generateConfirmationEmail(validatedData)
    
    // Send email to admin
    await emailService.sendEmail(
      'admin@thewelfareteaminc.org', // Replace with actual admin email
      `New Contact Form: ${validatedData.subject} [${validatedData.urgency.toUpperCase()}]`,
      adminEmailHtml
    )
    
    // Send confirmation email to user
    await emailService.sendEmail(
      validatedData.email,
      'Thank you for contacting The Welfare Team',
      confirmationEmailHtml
    )
    
    // Log submission for analytics (in production, use proper logging service)
    console.log('Contact form submission:', {
      timestamp: new Date().toISOString(),
      inquiryType: validatedData.inquiryType,
      urgency: validatedData.urgency,
      hasPhone: !!validatedData.phone,
      program: validatedData.program,
      newsletter: validatedData.newsletter
    })
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Your message has been sent successfully. We will get back to you soon!' 
      },
      { status: 200 }
    )
    
  } catch (error) {
    console.error('Contact form submission error:', error)
    
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Please check your form data and try again.',
          errors: error.message 
        },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'An error occurred while processing your request. Please try again later.' 
      },
      { status: 500 }
    )
  }
}

// Handle preflight requests for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}