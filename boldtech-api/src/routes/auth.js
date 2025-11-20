import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { AdminUser } from '../models/AdminUser.js'

const router = express.Router()

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {}
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' })
  const user = await AdminUser.findOne({ email })
  if (!user) return res.status(401).json({ error: 'Invalid credentials' })
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
  const token = jwt.sign({ uid: user._id, email }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '8h' })
  return res.json({ token })
})

router.post('/change-password', async (req, res) => {
  const { email, oldPassword, newPassword } = req.body || {}
  if (!email || !oldPassword || !newPassword) return res.status(400).json({ error: 'Missing fields' })
  const user = await AdminUser.findOne({ email })
  if (!user) return res.status(404).json({ error: 'User not found' })
  const ok = await bcrypt.compare(oldPassword, user.passwordHash)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
  user.passwordHash = await bcrypt.hash(newPassword, 10)
  await user.save()
  return res.json({ ok: true })
})

export default router