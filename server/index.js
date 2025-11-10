import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
// Serve public folder and uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, '..', 'public')));

// Ensure directories exist
const dataDir = path.join(__dirname, 'data');
const uploadsDir = path.join(__dirname, 'uploads');
const profileImagesDir = path.join(uploadsDir, 'profile-images');

async function ensureDirs() {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.mkdir(profileImagesDir, { recursive: true });
  // ensure data files exist
  const commentsFile = path.join(dataDir, 'comments.json');
  const contactsFile = path.join(dataDir, 'contacts.json');
  try {
    await fs.access(commentsFile);
  } catch (e) {
    await fs.writeFile(commentsFile, '[]');
  }
  try {
    await fs.access(contactsFile);
  } catch (e) {
    await fs.writeFile(contactsFile, '[]');
  }
}

await ensureDirs();

// Multer setup for profile image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, profileImagesDir);
  },
  filename: function (req, file, cb) {
    const unique = `${Date.now()}-${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, unique);
  }
});
const upload = multer({ storage });

const COMMENTS_FILE = path.join(dataDir, 'comments.json');
const CONTACTS_FILE = path.join(dataDir, 'contacts.json');

async function readJson(file) {
  const txt = await fs.readFile(file, 'utf8');
  return JSON.parse(txt || '[]');
}

async function writeJson(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf8');
}

// GET comments
app.get('/api/comments', async (req, res) => {
  try {
    const comments = await readJson(COMMENTS_FILE);
    res.json({ success: true, data: comments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to read comments' });
  }
});

// POST comment (multipart form with optional profileImage)
app.post('/api/comments', upload.single('profileImage'), async (req, res) => {
  try {
    const { userName, content } = req.body;
    if (!userName || !content) {
      return res.status(400).json({ success: false, message: 'Missing fields' });
    }

    let profileImageUrl = null;
    if (req.file) {
      // serve at /uploads/profile-images/<filename>
      profileImageUrl = `/uploads/profile-images/${req.file.filename}`;
    }

    const comments = await readJson(COMMENTS_FILE);
    const newComment = {
      id: uuidv4(),
      userName,
      content,
      profileImage: profileImageUrl,
      createdAt: new Date().toISOString(),
    };
    comments.unshift(newComment); // newest first
    await writeJson(COMMENTS_FILE, comments);
    res.json({ success: true, data: newComment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to post comment' });
  }
});

// POST contact
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message, phone } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Missing fields' });
    }

    const contacts = await readJson(CONTACTS_FILE);
    const newContact = {
      id: uuidv4(),
      name,
      email,
      phone: phone || null,
      message,
      createdAt: new Date().toISOString(),
    };
    contacts.unshift(newContact);
    await writeJson(CONTACTS_FILE, contacts);

    // Try to send email notification if SMTP is configured
    const notifyEmail = process.env.NOTIFY_EMAIL || 'nikhilpalyal6@gmail.com';
    const smtpHost = process.env.SMTP_HOST;
    if (smtpHost) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
          secure: process.env.SMTP_SECURE === 'true',
          auth: process.env.SMTP_USER
            ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
            : undefined,
        });

        const mailBody = `New contact message:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || '-'}\n\nMessage:\n${message}`;

        await transporter.sendMail({
          from: process.env.FROM_EMAIL || (process.env.SMTP_USER || 'no-reply@example.com'),
          to: notifyEmail,
          subject: `New contact from ${name}`,
          text: mailBody,
        });
      } catch (mailErr) {
        console.error('Failed to send notification email:', mailErr);
        // continue — contact is still saved
      }
    } else {
      console.log('SMTP not configured; skipping email send. To enable, set SMTP_HOST and related env vars.');
    }

    res.json({ success: true, data: newContact });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to save contact' });
  }
});

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
