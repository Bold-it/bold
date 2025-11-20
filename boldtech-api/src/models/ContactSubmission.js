import mongoose from 'mongoose'

const ContactSubmissionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  projectType: { type: String },
  budget: { type: String },
  timeline: { type: String },
  details: { type: String },
  contactMethods: { type: [String], default: [] },
  read: { type: Boolean, default: false },
}, { timestamps: true })

export const ContactSubmission = mongoose.model('ContactSubmission', ContactSubmissionSchema)