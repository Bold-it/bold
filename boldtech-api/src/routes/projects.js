import express from 'express'
import { Project } from '../models/Project.js'
import { authMiddleware } from '../middleware/auth.js'

const router = express.Router()

router.get('/', async (req, res) => {
  const { search = '', category } = req.query
  const q = {}
  if (search) q.title = { $regex: search, $options: 'i' }
  if (category) q.category = category
  const items = await Project.find(q).sort({ createdAt: -1 })
  res.json(items)
})

router.post('/', authMiddleware, async (req, res) => {
  try {
    const doc = await Project.create(req.body)
    res.status(201).json(doc)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const doc = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(doc)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id)
    res.json({ ok: true })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

export default router