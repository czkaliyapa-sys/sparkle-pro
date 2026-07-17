import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'mail.deegits.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'conrad@deegits.com',
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(request) {
  try {
    const { name, email, phone, service, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return Response.json({ success: false, message: 'All required fields must be filled in.' }, { status: 400 });
    }

    await transporter.sendMail({
      from: `"Sparkle Pro Website" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL || 'info@sparkle-pro.co.uk',
      replyTo: email,
      subject: `New Enquiry: ${subject}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
          <div style="background:#446ed3;padding:24px;text-align:center;">
            <h1 style="color:#fff;margin:0;font-size:1.4rem;">New Enquiry — Sparkle Pro</h1>
          </div>
          <div style="padding:32px;background:#f7faff;border:1px solid #dce8f8;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px 0;font-weight:bold;color:#446ed3;width:140px;">Name:</td><td style="padding:8px 0;">${name}</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold;color:#446ed3;">Email:</td><td style="padding:8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
              ${phone ? `<tr><td style="padding:8px 0;font-weight:bold;color:#446ed3;">Phone:</td><td style="padding:8px 0;">${phone}</td></tr>` : ''}
              ${service ? `<tr><td style="padding:8px 0;font-weight:bold;color:#446ed3;">Service:</td><td style="padding:8px 0;">${service}</td></tr>` : ''}
              <tr><td style="padding:8px 0;font-weight:bold;color:#446ed3;">Subject:</td><td style="padding:8px 0;">${subject}</td></tr>
            </table>
            <hr style="border:1px solid #dce8f8;margin:16px 0;" />
            <p style="font-weight:bold;color:#446ed3;margin-bottom:8px;">Message:</p>
            <p style="background:#fff;padding:16px;border-radius:8px;border:1px solid #dce8f8;white-space:pre-wrap;">${message}</p>
          </div>
          <div style="padding:16px;text-align:center;color:#7a8a9a;font-size:0.85rem;">Sparkle Pro Maintenance Ltd</div>
        </div>
      `,
    });

    // Confirmation to customer
    await transporter.sendMail({
      from: `"Sparkle Pro Maintenance Ltd" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'We received your enquiry — Sparkle Pro',
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
          <div style="background:#446ed3;padding:24px;text-align:center;">
            <h1 style="color:#fff;margin:0;font-size:1.4rem;">Thank You, ${name}!</h1>
          </div>
          <div style="padding:32px;background:#f7faff;border:1px solid #dce8f8;">
            <p>Thank you for contacting <strong>Sparkle Pro Maintenance Ltd</strong>. We have received your enquiry and will get back to you within 24 hours.</p>
            <p><strong>Your enquiry:</strong><br/>${subject}</p>
            <hr style="border:1px solid #dce8f8;margin:16px 0;" />
            <p>In the meantime, reach us directly:</p>
            <p>📞 <a href="tel:+447577688685">+44 7577 688685</a><br/>
            💬 <a href="https://wa.me/447577688685">WhatsApp Us</a></p>
          </div>
          <div style="padding:16px;text-align:center;color:#7a8a9a;font-size:0.85rem;">Sparkle Pro Maintenance Ltd — Clean. Care. Excel.</div>
        </div>
      `,
    });

    return Response.json({ success: true, message: "Message sent! We'll be in touch within 24 hours." });
  } catch (error) {
    console.error('Contact API error:', error);
    return Response.json({ success: false, message: 'Failed to send. Please try again or call us directly.' }, { status: 500 });
  }
}
