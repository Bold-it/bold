import express from 'express'
import { ContactSubmission } from '../models/ContactSubmission.js'
import { authMiddleware } from '../middleware/auth.js'

const router = express.Router()

router.get('/', authMiddleware, async (req, res) => {
  const items = await ContactSubmission.find({}).sort({ createdAt: -1 })
  res.json(items)
})

router.patch('/:id', authMiddleware, async (req, res) => {
  const { read } = req.body
  const doc = await ContactSubmission.findByIdAndUpdate(req.params.id, { read }, { new: true })
  res.json(doc)
})

router.delete('/:id', authMiddleware, async (req, res) => {
  await ContactSubmission.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
})

export default router