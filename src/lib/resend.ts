import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export default resend;

export async function sendOrderConfirmation(
  email: string,
  orderId: string,
  customerName: string,
  total: number
) {
  return resend.emails.send({
    from: "Quantum Cure <orders@quantumcure.com>",
    to: email,
    subject: `Order Confirmation - ${orderId}`,
    html: `
      <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #000; padding: 40px; text-align: center;">
          <h1 style="color: #D4AF37; font-family: 'Cinzel', serif; margin: 0;">Quantum Cure™</h1>
        </div>
        <div style="padding: 40px; background: #fff;">
          <h2 style="color: #111;">Thank you for your order, ${customerName}!</h2>
          <p style="color: #555;">Your order <strong>#${orderId}</strong> has been confirmed.</p>
          <p style="color: #555;">Total: $${total.toFixed(2)}</p>
          <p style="color: #555;">We'll notify you when your order ships.</p>
        </div>
        <div style="background: #111; padding: 20px; text-align: center; color: #888;">
          <p style="margin: 0;">© 2025 Quantum Health. All rights reserved.</p>
        </div>
      </div>
    `,
  });
}

export async function sendContactNotification(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return resend.emails.send({
    from: "Quantum Cure <contact@quantumcure.com>",
    to: process.env.ADMIN_EMAIL!,
    subject: `New Contact: ${data.subject}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Subject:</strong> ${data.subject}</p>
      <p><strong>Message:</strong> ${data.message}</p>
    `,
  });
}

export async function sendDistributorNotification(data: {
  name: string;
  company: string;
  country: string;
  email: string;
  phone: string;
}) {
  return resend.emails.send({
    from: "Quantum Cure <distributor@quantumcure.com>",
    to: process.env.ADMIN_EMAIL!,
    subject: `New Distributor Application - ${data.company}`,
    html: `
      <h2>New Distributor Application</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Company:</strong> ${data.company}</p>
      <p><strong>Country:</strong> ${data.country}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
    `,
  });
}
