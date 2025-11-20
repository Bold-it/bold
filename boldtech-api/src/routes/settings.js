import express from 'express'
import { Settings } from '../models/Settings.js'
import { authMiddleware } from '../middleware/auth.js'

const router = express.Router()

router.get('/', async (req, res) => {
  const doc = await Settings.findOne({})
  res.json(doc || {})
})

router.put('/', authMiddleware, async (req, res) => {
  const doc = await Settings.findOneAndUpdate({}, req.body, { new: true, upsert: true })
  res.json(doc)
})

export default router