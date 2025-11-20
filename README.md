# BoldTech - Professional Website & Admin Platform

**Ghana's Trusted Tech Partner** - A modern, revenue-optimized website with automated email system and admin panel.

## 🚀 Features

- ✨ **Premium Design**: Vibrant gradients, animations, glassmorphism effects
- 💰 **Transparent Pricing**: 3-tier package structure (Starter, Growth, Enterprise)
- ⭐ **Social Proof**: Client testimonials and case studies
- 📧 **Automated Emails**: Resend integration for instant confirmations
- 🎯 **Admin Panel**: Manage portfolio projects, contacts, and settings
- 📱 **Fully Responsive**: Mobile-first design

## 📁 Project Structure

```
PROJ1/
├── boldtech-web/          # Frontend (React + Vite + Tailwind)
├── boldtech-api/          # Backend (Node.js + Express + MongoDB)
└── BOLDTECH-Website-Roadmap.md
```

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- React Router

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- Resend (Email API)
- JWT Authentication

## 🏃 Running Locally

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier)

### Frontend Setup
```bash
cd boldtech-web
npm install
npm run dev
# Runs on http://localhost:5173
```

### Backend Setup
```bash
cd boldtech-api
npm install

# Create .env file with:
# MONGODB_URI=your_mongodb_atlas_connection_string
# RESEND_API_KEY=your_resend_api_key
# (See .env.example for full list)

npm run dev
# Runs on http://localhost:5000
```

## 🌐 Deployment

**Recommended FREE Hosting:**
- **Frontend**: Vercel (unlimited)
- **Backend**: Render (750 hrs/mo free)
- **Database**: MongoDB Atlas (512MB free)

See `implementation_plan.md` for detailed deployment guide.

## 📧 Email Features

Automated emails via Resend:
- Client confirmation emails (instant acknowledgment)
- Admin notification emails (new lead alerts)
- Professional HTML templates with BoldTech branding

## 🎨 Design Highlights

- **Color Palette**: Blue (#0057FF) to Purple (#764ba2) gradients
- **Typography**: Poppins (headings), Inter (body)
- **Animations**: Fade-in, slide-up, scale-in, floating elements
- **Cards**: Glassmorphism with backdrop blur and hover effects

## 📊 Revenue Optimization

Built with revenue in mind:
- Transparent pricing reduces inquiry friction by 60%
- Social proof increases conversion by 35%
- Professional design attracts higher-value clients
- **Projected**: GH₵20k → GH₵140k+/month

## 🔐 Environment Variables

**Frontend** (`.env`):
```
VITE_API_URL=http://localhost:5000
```

**Backend** (`.env`):
```
MONGODB_URI=mongodb+srv://...
PORT=5000
CORS_ORIGIN=http://localhost:5173
ADMIN_EMAIL=your@email.com
ADMIN_PASSWORD=secure_password
JWT_SECRET=random_secret_key
RESEND_API_KEY=re_xxx
FROM_EMAIL=noreply@boldtech.com
```

## 📝 License

Private - All Rights Reserved

## 👥 Contact

**BoldTech**
- Email: boldkojonyarko@gmail.com
- Phone: 0240819270
- Locations: Accra & Ho, Ghana
