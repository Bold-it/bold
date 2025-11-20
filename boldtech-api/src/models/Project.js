import mongoose from 'mongoose'

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String },
  technologies: { type: [String], default: [] },
  featuredImage: { type: String },
  gallery: { type: [String], default: [] },
  status: { type: String, enum: ['Published', 'Draft'], default: 'Published' },
}, { timestamps: true })

export const Project = mongoose.model('Project', ProjectSchema)