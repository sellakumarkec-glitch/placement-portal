# 🚀 Setup and Installation Guide

## Complete Step-by-Step Guide for Smart Placement Preparation Portal

### Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [Database Setup](#database-setup)
5. [Running the Application](#running-the-application)
6. [Troubleshooting](#troubleshooting)
7. [Next Steps](#next-steps)

---

## Prerequisites

Before you begin, make sure you have the following installed on your machine:

### Required
- **Node.js** (v14.0 or higher) - [Download](https://nodejs.org/)
  - Verify: `node --version` and `npm --version`
- **MongoDB** (local or MongoDB Atlas account) - [Download](https://www.mongodb.com/try/download/community)
  - For cloud: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

### Recommended
- **VS Code** - Code editor
- **Postman** - API testing (optional)
- **MongoDB Compass** - Database GUI (optional)

---

## Backend Setup

### Step 1: Navigate to Server Directory
```bash
cd server
```

### Step 2: Install Dependencies
```bash
npm install
```

**Expected packages:**
- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- express-validator
- nodemon (dev)

### Step 3: Configure Environment Variables

Create a `.env` file in the `server` directory:
```bash
cp .env.example .env
```

Edit `.env` and configure:

#### For Local MongoDB:
```env
MONGODB_URI=mongodb://localhost:27017/placement-portal
PORT=5000
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

#### For MongoDB Atlas (Cloud):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/placement-portal?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**How to get MongoDB Atlas connection string:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Click "Connect"
5. Choose "Connect your application"
6. Copy the connection string
7. Replace `<password>` with your database password
8. Append `/placement-portal?retryWrites=true&w=majority` to the end

### Step 4: Seed Sample Data

Populate the database with sample questions:
```bash
npm run dev  # This will NOT seed
# OR directly run seed
node seed.js
```

**Output should show:**
```
✓ MongoDB Connected
✓ Cleared existing questions
✓ Inserted 18 sample questions
✓ Topics: Ratio, Reasoning, Coding, Probability, Arithmetic, Geometry

✓ Question Distribution:
  Arithmetic - Easy: 1 questions
  Arithmetic - Medium: 1 questions
  Coding - Easy: 1 questions
  ... (more topics)
```

### Step 5: Start Backend Server

```bash
npm run dev
```

**Expected output:**
```
✓ Server running on port 5000
✓ Environment: development
✓ MongoDB Connected Successfully
```

**Test the server:** Open `http://localhost:5000/` in browser
You should see:
```json
{
  "success": true,
  "message": "Smart Placement Preparation Portal API",
  "version": "1.0.0"
}
```

---

## Frontend Setup

### Step 1: Navigate to Client Directory
```bash
cd client
```

### Step 2: Install Dependencies
```bash
npm install
```

**Expected packages:**
- react
- react-router-dom
- axios
- recharts
- lucide-react

### Step 3: Configure Environment Variables

Create a `.env.local` file:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Note:** If backend is on a different URL, update accordingly

### Step 4: Start Frontend Server

```bash
npm start
```

**Expected output:**
```
Starting the development server...
Compiled successfully!
You can now view client in the browser.
Local: http://localhost:3000
```

Browser should open automatically to `http://localhost:3000`

---

## Database Setup

### Option 1: Local MongoDB

#### Install MongoDB Community Edition:
- **Windows**: Download from [here](https://www.mongodb.com/try/download/community)
- **macOS**: `brew tap mongodb/brew` then `brew install mongodb-community`
- **Linux**: Follow official [instructions](https://docs.mongodb.com/manual/administration/install-on-linux/)

#### Start MongoDB:
**Windows (PowerShell as Admin):**
```bash
mongod
```

**macOS/Linux:**
```bash
brew services start mongodb-community
```

#### Verify Connection:
```bash
mongo
```
Or use MongoDB Compass for GUI.

---

### Option 2: MongoDB Atlas (Cloud)

1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Add database user (username/password)
4. Whitelist your IP address
5. Get connection string from "Connect" button
6. Use connection string in `.env` file

---

## Running the Application

### Terminal 1: Start Backend
```bash
cd server
npm run dev
```

### Terminal 2: Start Frontend
```bash
cd client
npm start
```

### Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

---

## First Time User Guide

### 1. Create Account
- Click "Register" button
- Fill in: Name, Email, Password, Confirm Password
- Click "Create Account"

### 2. Explore Dashboard
- View your stats (should all be 0 initially)
- See available topics
- Check weak areas (will be empty initially)

### 3. Start a Quiz
- Click on a topic (e.g., "Ratio")
- Choose difficulty (Easy/Medium/Hard)
- Click "Start Quiz" button
- Answer 5 questions with 60-second timer
- Submit your answers

### 4. View Results
- See your score and accuracy
- Get performance insights
- Review question explanations
- Get recommendations for next quiz

### 5. Track Progress
- Return to Dashboard after more quizzes
- Watch accuracy improve
- See weak topics reduce
- Follow recommendations

---

## Troubleshooting

### Issue: "Cannot connect to MongoDB"
**Solution:**
- Verify MongoDB is running
- Check `MONGODB_URI` in `.env`
- For local: ensure `mongod` service is started
- For Atlas: check IP whitelist and password

### Issue: "Port 5000 already in use"
**Solution:**
- Change port in `.env`: `PORT=5001`
- Or kill process using port 5000:
  - Windows: `netstat -ano | findstr :5000`
  - macOS/Linux: `lsof -i :5000` then `kill -9 <PID>`

### Issue: "Port 3000 already in use"
**Solution:**
- Run on different port: `PORT=3001 npm start`

### Issue: "CORS error - Cannot reach backend from frontend"
**Solution:**
- Verify backend is running on `http://localhost:5000`
- Check `REACT_APP_API_URL` in `.env.local`
- Backend CORS should allow `localhost:3000`

### Issue: "Authentication failed" or "Invalid token"
**Solution:**
- Clear browser localStorage: `localStorage.clear()`
- Log out and log back in
- Check JWT_SECRET environment variable

### Issue: "Questions not loading"
**Solution:**
- Run seed script: `node seed.js`
- Check MongoDB connection
- Verify questions collection is not empty

### Issue: "npm install fails"
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install

# Or use yarn
npm install -g yarn
yarn install
```

---

## API Testing with Postman

### 1. Import Collection (Optional)
Create requests for:

**Register:**
```
POST http://localhost:5000/api/auth/register
Body (JSON):
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Login:**
```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Get Questions:**
```
GET http://localhost:5000/api/questions/all?topic=Ratio&difficulty=Easy&limit=5
```

**Get Topics:**
```
GET http://localhost:5000/api/questions/topics
```

---

## Project File Structure After Setup

```
placement-portal/
├── client/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── context/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env.local
├── server/
│   ├── node_modules/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── seed.js
│   ├── index.js
│   ├── package.json
│   └── .env
└── README.md
```

---

## Next Steps

### 1. Add More Features
- Company-specific questions
- Video explanations
- Discussion forum
- Study group matching

### 2. Improve Performance
- Add caching with Redis
- Implement pagination
- Optimize database queries
- Add CDN for static files

### 3. Deployment
- Deploy backend to Heroku/Railway
- Deploy frontend to Vercel/Netlify
- Set up CI/CD pipeline
- Configure custom domain

### 4. Admin Features
- Admin dashboard
- Add/edit questions
- View user statistics
- Manage content

### 5. Mobile App
- React Native app
- Offline mode
- Push notifications
- Mobile-optimized UI

---

## Useful Commands

### Backend
```bash
cd server
npm install          # Install dependencies
npm run dev         # Start development server
npm start           # Start production server
node seed.js        # Seed sample data
npm test            # Run tests (if configured)
```

### Frontend
```bash
cd client
npm install         # Install dependencies
npm start           # Start development server
npm run build       # Build for production
npm test            # Run tests
npm run eject       # Eject from create-react-app (irreversible)
```

### Git
```bash
git status          # Check status
git add .           # Stage all files
git commit -m       # Commit changes
git push            # Push to remote
```

---

## Performance Tips

1. **Development:** Use `npm run dev` for backend (nodemon auto-restart)
2. **Database:** Create indexes for frequently queried fields
3. **Frontend:** Use React DevTools for debugging
4. **API:** Test endpoints with Postman before integration

---

## Security Checklist

- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Set `NODE_ENV=production` for production
- [ ] Use HTTPS in production
- [ ] Add rate limiting
- [ ] Validate all inputs
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets
- [ ] Enable CORS only for trusted domains

---

## Support & Help

- **Issues?** Check the [README.md](../README.md)
- **API Questions?** See API Documentation in README
- **Database Issues?** Check MongoDB documentation
- **React Issues?** Check React documentation

---

**Happy Preparing! 🚀**

Last Updated: 2024
Version: 1.0.0
