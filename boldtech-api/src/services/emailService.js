import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const FROM_EMAIL = process.env.FROM_EMAIL || 'onboarding@resend.dev'

/**
 * Send confirmation email to client
 */
export async function sendClientConfirmation(contactData) {
    const { name, email, projectType, budget, timeline, details } = contactData

    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: email,
            subject: 'Thank You for Contacting BoldTech - We\'ll Be In Touch Soon!',
            html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #0057FF 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
              .header h1 { margin: 0; font-size: 28px; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
              .info-box { background: white; padding: 20px; margin: 20px 0; border-left: 4px solid #0057FF; border-radius: 5px; }
              .info-box h3 { margin-top: 0; color: #0057FF; }
              .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
              .button { display: inline-block; padding: 12px 30px; background: #FF6B35; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🚀 BoldTech</h1>
                <p style="margin: 10px 0 0 0; font-size: 16px;">Ghana's Trusted Tech Partner</p>
              </div>
              <div class="content">
                <h2 style="color: #0057FF;">Hi ${name}! 👋</h2>
                <p>Thank you for reaching out to BoldTech. We've received your inquiry and we're excited to learn about your project!</p>
                
                <div class="info-box">
                  <h3>📋 Your Submission Details</h3>
                  <p><strong>Project Type:</strong> ${projectType || 'Not specified'}</p>
                  <p><strong>Budget Range:</strong> ${budget || 'Not specified'}</p>
                  <p><strong>Timeline:</strong> ${timeline || 'Not specified'}</p>
                  ${details ? `<p><strong>Details:</strong> ${details}</p>` : ''}
                </div>

                <h3>⏱️ What Happens Next?</h3>
                <ol>
                  <li><strong>Review</strong> - Our team will review your requirements (within 24 hours)</li>
                  <li><strong>Reply</strong> - We'll send you a detailed response via email or WhatsApp</li>
                  <li><strong>Consultation</strong> - We'll schedule a free consultation call if needed</li>
                  <li><strong>Proposal</strong> - You'll receive a custom proposal with timeline and pricing</li>
                </ol>

                <p style="text-align: center;">
                  <a href="https://wa.me/233240819270" class="button">💬 WhatsApp Us Now</a>
                </p>

                <div class="info-box">
                  <h3>📞 Need Immediate Assistance?</h3>
                  <p><strong>Phone:</strong> 0240819270</p>
                  <p><strong>Email:</strong> boldkojonyarko@gmail.com</p>
                  <p><strong>Working Hours:</strong> Mon-Fri, 9am-5pm</p>
                </div>

                <p>We typically respond within <strong>24 hours</strong> on business days. For urgent matters, please WhatsApp or call us directly.</p>
              </div>
              <div class="footer">
                <p>BoldTech - Serving Businesses Across Accra, Ho & Beyond</p>
                <p style="font-size: 12px; color: #999;">This is an automated confirmation email. Please do not reply to this email.</p>
              </div>
            </div>
          </body>
        </html>
      `,
        })

        if (error) {
            console.error('Resend error (client):', error)
            return { success: false, error }
        }

        console.log('Client confirmation sent:', data)
        return { success: true, data }
    } catch (error) {
        console.error('Error sending client email:', error)
        return { success: false, error: error.message }
    }
}

/**
 * Send notification email to admin
 */
export async function sendAdminNotification(contactData) {
    const { name, email, phone, projectType, budget, timeline, details, contactMethods } = contactData

    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: process.env.ADMIN_EMAIL || 'boldkojonyarko@gmail.com',
            subject: `🔔 New Contact Form Submission - ${name}`,
            html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #0057FF; color: white; padding: 20px; text-align: center; }
              .content { background: #f9f9f9; padding: 20px; }
              .info-row { background: white; padding: 15px; margin: 10px 0; border-left: 3px solid #FF6B35; }
              .info-row strong { color: #0057FF; display: inline-block; width: 150px; }
              .urgent { background: #FFF3CD; border-left: 3px solid #FF6B35; padding: 15px; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>🔔 New Lead Alert!</h2>
              </div>
              <div class="content">
                <div class="urgent">
                  <strong>⚡ Action Required:</strong> New contact form submission received!
                </div>

                <h3>Contact Information</h3>
                <div class="info-row">
                  <strong>Name:</strong> ${name}
                </div>
                <div class="info-row">
                  <strong>Email:</strong> <a href="mailto:${email}">${email}</a>
                </div>
                <div class="info-row">
                  <strong>Phone:</strong> <a href="tel:${phone}">${phone}</a>
                </div>

                <h3>Project Details</h3>
                <div class="info-row">
                  <strong>Project Type:</strong> ${projectType || 'Not specified'}
                </div>
                <div class="info-row">
                  <strong>Budget:</strong> ${budget || 'Not specified'}
                </div>
                <div class="info-row">
                  <strong>Timeline:</strong> ${timeline || 'Not specified'}
                </div>
                ${details ? `
                <div class="info-row">
                  <strong>Details:</strong><br>${details}
                </div>
                ` : ''}
                ${contactMethods && contactMethods.length > 0 ? `
                <div class="info-row">
                  <strong>Preferred Contact:</strong> ${contactMethods.join(', ')}
                </div>
                ` : ''}

                <div style="text-align: center; margin-top: 30px;">
                  <a href="tel:${phone}" style="display: inline-block; padding: 12px 25px; background: #0057FF; color: white; text-decoration: none; border-radius: 5px; margin: 5px;">📞 Call Now</a>
                  <a href="mailto:${email}" style="display: inline-block; padding: 12px 25px; background: #FF6B35; color: white; text-decoration: none; border-radius: 5px; margin: 5px;">📧 Email Reply</a>
                  <a href="https://wa.me/${phone.replace(/\D/g, '')}" style="display: inline-block; padding: 12px 25px; background: #25D366; color: white; text-decoration: none; border-radius: 5px; margin: 5px;">💬 WhatsApp</a>
                </div>

                <p style="margin-top: 30px; padding: 15px; background: #E3F2FD; border-radius: 5px;">
                  <strong>💡 Quick Tip:</strong> Respond within 24 hours to maximize conversion rate!
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
        })

        if (error) {
            console.error('Resend error (admin):', error)
            return { success: false, error }
        }

        console.log('Admin notification sent:', data)
        return { success: true, data }
    } catch (error) {
        console.error('Error sending admin email:', error)
        return { success: false, error: error.message }
    }
}
