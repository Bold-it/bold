import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { connectDB } from './db.js'
import { ContactSubmission } from './models/ContactSubmission.js'
import { AdminUser } from './models/AdminUser.js'
import { sendClientConfirmation, sendAdminNotification } from './services/emailService.js'
import authRoutes from './routes/auth.js'
import projectRoutes from './routes/projects.js'
import contactRoutes from './routes/contacts.js'
import settingsRoutes from './routes/settings.js'

dotenv.config()

const app = express()
app.use(express.json())
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))

app.get('/health', (req, res) => {
  res.json({ ok: true, version: '0.0.1' })
})


const ContactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  projectType: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  details: z.string().optional(),
  contactMethods: z.array(z.string()).optional(),
})

app.post('/api/contact', async (req, res) => {
  const parse = ContactSchema.safeParse(req.body)
  if (!parse.success) {
    return res.status(400).json({ error: 'Invalid data', issues: parse.error.issues })
  }
  try {
    // Save to database
    const doc = await ContactSubmission.create(parse.data)

    // Send automated emails (don't block on email failures)
    Promise.all([
      sendClientConfirmation(parse.data),
      sendAdminNotification(parse.data)
    ]).catch(err => {
      console.error('Email sending error:', err)
      // Don't fail the request if emails fail
    })

    return res.status(201).json({
      id: doc._id,
      message: 'Thank you! We\'ve received your inquiry and will respond within 24 hours.'
    })
  } catch (err) {
    console.error('Create contact error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
})

// Admin routes
app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/contacts', contactRoutes)
app.use('/api/settings', settingsRoutes)

const PORT = process.env.PORT || 5000
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/boldtech'

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL || 'admin@boldtech.local'
  const password = process.env.ADMIN_PASSWORD || 'admin1234'
  const exists = await AdminUser.findOne({ email })
  if (!exists) {
    const hash = await bcrypt.hash(password, 10)
    await AdminUser.create({ email, passwordHash: hash })
    console.log('Seeded admin user:', email)
  }
}

connectDB(MONGODB_URI).then(async () => {
  await seedAdmin()
  app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`))
})