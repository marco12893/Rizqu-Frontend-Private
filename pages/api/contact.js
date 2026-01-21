export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { name, email, message, phone, subject } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // TODO: Integrate email provider (e.g., Resend, SendGrid) or CRM webhook here.
  // For now, just log to server console.
  console.log('[Contact] New message:', { name, email, phone, subject, message });

  return res.status(200).json({ ok: true });
}
