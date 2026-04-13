# ⚡ Quick Start Guide - 5 Minutes Setup

Get the Smart Placement Preparation Portal running in just 5 minutes!

## Prerequisites Check (< 1 minute)
Ensure you have installed:
- Node.js 14+ ([Download](https://nodejs.org/))
- MongoDB ([Local](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas))

Verify:
```bash
node --version  # Should be v14+
npm --version   # Should be v6+
```

---

## Option A: Quick Start (No Docker)

### 1. Backend Setup (2 minutes)
```bash
cd server
npm install
cp .env.example .env
node seed.js
npm run dev
```

**Expected Output:**
```
✓ Server running on port 5000
✓ MongoDB Connected Successfully
```

### 2. Frontend Setup (2 minutes)
Open new terminal:
```bash
cd client
npm install
npm start
```

**Browser Opens:**
```
http://localhost:3000
```

### 3. Access Application (1 minute)
- Go to http://localhost:3000
- Click "Register" or "Sign In"
- Create account: name, email, password
- Start taking quizzes!

---

## Option B: Docker Setup (Fastest)

### Single Command Setup:
```bash
docker-compose up --build
```

Then:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Database**: Running on port 27017

---

## First Quiz in 2 Minutes

1. Register with any email/password
2. Click "Dashboard"
3. Select "Ratio" topic
4. Click green button to start
5. Answer 5 questions (60 sec each)
6. See instant results!

---

## Test Account (Already Exists After Seed)

If seeding worked, you'll have sample questions ready. Just register a new account!

---

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| `Port 5000 in use` | Change PORT in `.env` to 5001 |
| `Port 3000 in use` | `PORT=3001 npm start` |
| `MongoDB connection failed` | Start MongoDB: `mongod` |
| `npm install fails` | `npm cache clean --force` |

---

## Next Steps

1. **Read full setup guide**: See `SETUP_GUIDE.md`
2. **Explore features**: Check dashboard and analytics
3. **See all features**: Read `FEATURES.md`
4. **Deploy**: Follow deployment instructions in `README.md`

---

## Useful URLs

- **Frontend**: http://localhost:3000
- **API Base**: http://localhost:5000/api
- **MongoDB Compass**: mongodb://localhost:27017 (optional GUI)

---

## Need Help?

- **README.md** - Comprehensive documentation
- **SETUP_GUIDE.md** - Detailed setup instructions
- **FEATURES.md** - All features explained
- Check `.env.example` files for configuration

---

🎉 **That's it! You're ready to prepare for placements!**

Happy Studying! 📚🚀
