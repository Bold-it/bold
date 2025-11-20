# Quick Fix: API Server Connection Refused

## Problem
The API at `http://localhost:5000` isn't running because it's crashing on startup due to MongoDB connection failure.

## Solution Options

### **Option 1: Use MongoDB Atlas (Recommended - No local install needed)**

1. **Get a MongoDB connection string:**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Create free account (or login)
   - Create a free cluster (M0 Sandbox)
   - Click "Connect" → "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

2. **Update `.env` file:**
   ```bash
   # In d:\PROJ1\boldtech-api\.env
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/boldtech?retryWrites=true&w=majority
   ```

3. **Restart API server** - It should start successfully now!

---

### **Option 2: Install & Start MongoDB Locally**

**Windows:**
```bash
# Download MongoDB Community Server from mongodb.com
# Or install via Chocolatey:
choco install mongodb

# Start MongoDB:
mongod

# Or start as Windows service:
net start MongoDB
```

Then restart your API with `npm run dev`

---

### **Option 3: Skip Database (Quick Test Only)**

For immediate testing, I can modify the server to work WITHOUT MongoDB:

**Temporary changes:**
- Contact form will work
- Emails will send
- Data won't be saved to database
- Admin panel won't work

Would you like me to implement this quick workaround?

---

## Which option would you like?

1. **MongoDB Atlas** (cloud, free, easiest)
2. **Local MongoDB** (install required)
3. **Skip database** (temporary workaround for email testing)

Let me know and I'll help you set it up!
