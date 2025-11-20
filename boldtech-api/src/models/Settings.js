import mongoose from 'mongoose'

const SettingsSchema = new mongoose.Schema({
  siteTitle: String,
  tagline: String,
  contactPhone: String,
  contactEmail: String,
  whatsappNumber: String,
  businessHours: String,
  homepageHeroHeadline: String,
  homepageHeroSubheadline: String,
  stats: {
    projects: Number,
    satisfaction: Number,
    deliveryTime: String,
  },
  featuredProjectIds: { type: [String], default: [] },
}, { timestamps: true })

export const Settings = mongoose.model('Settings', SettingsSchema)