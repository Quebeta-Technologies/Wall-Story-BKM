const nodemailer = require('nodemailer');
const Contact = require('../models/Contact');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// POST /api/contact
exports.submitContact = async (req, res) => {
  const { name, email, message } = req.body;

  try {
    // 1. Save to DB
    const inquiry = await Contact.create({ name, email, message });

    // 2. Send email notification (non-blocking — don't fail the request if email fails)
    try {
      await transporter.sendMail({
        from: `"The Wall Story" <${process.env.SMTP_USER}>`,
        to: process.env.MAIL_TO,
        subject: `New consultation request from ${name}`,
        html: `
          <h2>New Consultation Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong><br/>${message || '(no message)'}</p>
          <hr/>
          <p style="color:#888;font-size:12px;">Submitted at ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
        `,
      });
    } catch (mailErr) {
      console.error('Email notification failed:', mailErr.message);
      // Continue — inquiry is already saved
    }

    res.status(201).json({ message: 'Inquiry received', id: inquiry._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/contact  (admin — list all inquiries)
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort('-createdAt');
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH /api/contact/:id  (admin — update status)
exports.updateStatus = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!contact) return res.status(404).json({ message: 'Not found' });
    res.json(contact);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
