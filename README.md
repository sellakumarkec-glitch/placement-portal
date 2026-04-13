# 🎓 Smart Placement Preparation Portal

A comprehensive full-stack web application designed to help students prepare for campus placements through personalized aptitude training, performance tracking, and intelligent recommendations.

## ✨ Features

### Core Features
- ✅ **User Authentication** - Secure JWT-based login and registration
- ✅ **Topic-wise Aptitude Questions** - 6 topics: Ratio, Reasoning, Coding, Probability, Arithmetic, Geometry
- ✅ **Real-time Quiz Timer** - Practice with time pressure
- ✅ **Smart Recommendations** - AI-powered suggestions based on weak areas
- ✅ **Performance Tracking** - Detailed analytics and progress monitoring
- ✅ **Difficulty Levels** - Easy, Medium, Hard questions with adaptive difficulty
- ✅ **Leaderboard System** - Compete with peers globally

### Advanced Features
- 📊 **Performance Dashboard** - Charts and visualizations
- 🎯 **Weak Topic Identification** - Automatic detection of weak areas
- 🔄 **Adaptive Difficulty** - Questions adjust based on performance
- 📈 **Progress Graphs** - Track improvement over time
- 🏆 **Daily Challenge** - Special hard-level questions for practice

## 🏗️ Project Structure

```
placement-portal/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── pages/                  # Page components
│   │   │   ├── Home.js            # Landing page
│   │   │   ├── Login.js           # Login page
│   │   │   ├── Register.js        # Registration page
│   │   │   ├── Dashboard.js       # Main dashboard
│   │   │   ├── Quiz.js            # Quiz page with timer
│   │   │   └── Results.js         # Results and analytics
│   │   ├── components/
│   │   │   ├── Navigation.js      # Navigation bar
│   │   │   └── ProtectedRoute.js  # Route protection
│   │   ├── services/
│   │   │   └── api.js             # API client and endpoints
│   │   ├── context/
│   │   │   └── AuthContext.js     # Authentication state
│   │   ├── styles/
│   │   │   ├── global.css         # Global styles
│   │   │   ├── navigation.css
│   │   │   ├── auth.css
│   │   │   ├── quiz.css
│   │   │   ├── dashboard.css
│   │   │   ├── results.css
│   │   │   └── home.css
│   │   ├── App.js                 # Main component with routing
│   │   └── index.js               # Entry point
│   └── package.json
│
├── server/                          # Node.js Backend
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── models/
│   │   ├── User.js                # User schema
│   │   ├── Question.js            # Question schema
│   │   └── Result.js              # Quiz result schema
│   ├── controllers/
│   │   ├── userController.js      # User auth logic
│   │   ├── questionController.js  # Question fetch logic
│   │   ├── resultController.js    # Result handling
│   │   └── recommendationController.js  # Recommendations
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── questionRoutes.js
│   │   ├── resultRoutes.js
│   │   └── recommendationRoutes.js
│   ├── middleware/
│   │   ├── authenticate.js        # JWT verification
│   │   └── errorHandler.js        # Error handling
│   ├── utils/
│   │   └── auth.js                # Auth utilities
│   ├── seed.js                    # Database seeding script
│   ├── index.js                   # Server entry point
│   ├── .env.example
│   └── package.json

└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env:**
   ```
   MONGODB_URI=mongodb://localhost:27017/placement-portal
   PORT=5000
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

5. **Seed the database with sample questions:**
   ```bash
   node seed.js
   ```

6. **Start the server:**
   ```bash
   npm run dev
   ```

   Server will run at `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file (optional):**
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

   App will open at `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Question Endpoints
- `GET /api/questions/all` - Get all questions with filters
- `GET /api/questions/topics` - Get available topics
- `GET /api/questions/topic` - Get questions by topic
- `GET /api/questions/random` - Get random questions for quiz
- `GET /api/questions/:id` - Get single question
- `POST /api/questions/create` - Create new question

### Result Endpoints
- `POST /api/results/submit` - Submit quiz result
- `GET /api/results/my-results` - Get user's quiz history
- `GET /api/results/analytics` - Get performance analytics
- `GET /api/results/detail/:id` - Get detailed result
- `GET /api/results/leaderboard` - Get top performers

### Recommendation Endpoints
- `GET /api/recommendations/personalized` - Get personalized recommendations
- `POST /api/recommendations/next-question` - Get suggested next question
- `GET /api/recommendations/daily-challenge` - Get daily challenge
- `GET /api/recommendations/summary` - Get performance summary

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  profilePicture: String,
  stats: {
    totalQuizzes: Number,
    totalScore: Number,
    averageAccuracy: Number
  },
  weakTopics: [{
    topic: String,
    accuracy: Number,
    attemptCount: Number,
    lastAttempted: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Questions Collection
```javascript
{
  _id: ObjectId,
  questionText: String,
  options: [String, String, String, String],
  correctAnswer: Number (0-3),
  explanation: String,
  topic: String (Ratio|Reasoning|Coding|Probability|Arithmetic|Geometry),
  difficulty: String (Easy|Medium|Hard),
  company: String,
  usageCount: Number,
  correctPercentage: Number,
  createdAt: Date
}
```

### Results Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  topic: String,
  difficulty: String,
  totalQuestions: Number,
  correctAnswers: Number,
  score: Number,
  accuracy: Number,
  totalTime: Number,
  questionResults: [{
    questionId: ObjectId,
    selectedAnswer: Number,
    isCorrect: Boolean,
    timeTaken: Number
  }],
  avgTimePerQuestion: Number,
  passStatus: String (Pass|Fail),
  completedAt: Date,
  createdAt: Date
}
```

## 🎯 Key Features Explained

### 1. Smart Recommendations
- Analyzes user performance across topics
- Identifies weak areas automatically
- Recommends questions based on:
  - Accuracy in each topic
  - Difficulty level progression
  - Time spent on questions

### 2. Adaptive Difficulty
- Easy: If topic accuracy < 40%
- Medium: If topic accuracy 40-70%
- Hard: If topic accuracy > 70%

### 3. Performance Tracking
- Tracks accuracy, speed, and consistency
- Maintains historical data for progress visualization
- Calculates metrics like:
  - Average accuracy per topic
  - Total practice time
  - Improvement trends

### 4. Real-time Timer
- 60 seconds per question
- Visual warning when time is running out
- Automatic move to next question when time expires

## 🔐 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcryptjs for secure password storage
- **Protected Routes** - Client-side route protection
- **Input Validation** - Server-side validation for all inputs
- **CORS** - Configured for secure cross-origin requests

## 📊 Technology Stack

### Frontend
- **React 19** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **Lucide React** - Icon library
- **CSS3** - Styling with custom properties

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin handling

## 🧪 Testing the Application

1. **Register a new account** with your details
2. **Browse available topics** on the dashboard
3. **Start a quiz** with Medium difficulty
4. **Answer questions** with the timer running
5. **View your results** with detailed analytics
6. **Check recommendations** based on performance
7. **Track progress** on the dashboard over time

## 📈 Sample Quiz Data

The seed script includes sample questions for:
- **Ratio**: 4 questions across difficulty levels
- **Reasoning**: 3 questions with logical problems
- **Coding**: 3 questions on algorithms
- **Probability**: 2 questions on probability theory
- **Arithmetic**: 2 questions on calculations
- **Geometry**: 2 questions on shapes and angles

## 🚀 Deployment

### Backend Deployment (Heroku)
```bash
cd server
heroku create your-app-name
git push heroku main
```

### Frontend Deployment (Vercel)
```bash
cd client
npm run build
vercel
```

## 📝 Environment Variables

### Server (.env)
```
MONGODB_URI=your_mongodb_uri
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=production
```

### Client (.env.local)
```
REACT_APP_API_URL=your_backend_url
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues or questions, please open an issue on GitHub or contact support.

## 🎓 Learning Outcomes

By using this platform, students will:
- Improve aptitude skills systematically
- Learn time management in exams
- Identify and overcome weak areas
- Track their progress over time
- Build confidence for placements
- Compare performance with peers

---

**Happy Preparing! 🚀 Best of luck for your placements! 🎉**
