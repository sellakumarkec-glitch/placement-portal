require("dotenv").config();
const mongoose = require("mongoose");
const Question = require("./models/Question");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/placement-portal";
    await mongoose.connect(mongoURI);
    console.log("✓ MongoDB Connected");
  } catch (error) {
    console.error("✗ Connection Error:", error.message);
    process.exit(1);
  }
};

const sampleQuestions = [
  // Ratio Questions
  {
    questionText: "The ratio of 3:4:5 means?",
    options: [
      "Three parts, four parts, and five parts in order",
      "12 in total",
      "Cannot be determined",
      "Equal to 3+4+5",
    ],
    correctAnswer: 0,
    topic: "Ratio",
    difficulty: "Easy",
    explanation: "A ratio is a comparison of quantities. 3:4:5 means 3 parts to 4 parts to 5 parts.",
  },
  {
    questionText: "If A:B = 2:3 and B:C = 4:5, then A:B:C = ?",
    options: ["2:3:4", "8:12:15", "2:12:5", "4:6:8"],
    correctAnswer: 1,
    topic: "Ratio",
    difficulty: "Medium",
    explanation: "A:B = 2:3 (multiply by 4), B:C = 4:5 (multiply by 3). So A:B:C = 8:12:15",
  },
  {
    questionText: "The ratio of boys to girls in a class is 5:3. If there are 40 boys, how many girls?",
    options: ["24", "30", "32", "36"],
    correctAnswer: 0,
    topic: "Ratio",
    difficulty: "Easy",
    explanation: "If 5 boys = 40, then 1 part = 8. So 3 girls = 3 × 8 = 24",
  },
  {
    questionText: "A sum of money is divided among A, B, and C in the ratio 5:7:3. If C gets Rs.300, what is the total sum?",
    options: ["Rs. 1500", "Rs. 1800", "Rs. 1200", "Rs. 2000"],
    correctAnswer: 0,
    topic: "Ratio",
    difficulty: "Hard",
    explanation: "C gets 3 parts = 300. So 1 part = 100. Total = (5+7+3) × 100 = 1500",
  },

  // Reasoning Questions
  {
    questionText: "Which number comes next in the series: 2, 4, 8, 16, ?",
    options: ["24", "30", "32", "36"],
    correctAnswer: 2,
    topic: "Reasoning",
    difficulty: "Easy",
    explanation: "Each number is doubled. 16 × 2 = 32",
  },
  {
    questionText: "Find the odd one out: Dog, Cat, Cow, Sparrow",
    options: ["Dog", "Cat", "Cow", "Sparrow"],
    correctAnswer: 3,
    topic: "Reasoning",
    difficulty: "Easy",
    explanation: "Sparrow is a bird while others are mammals",
  },
  {
    questionText: "If PEACE is coded as QGBDG, what is the code for PEACE?",
    options: ["PBDEG", "QGBDG", "QDAGF", "RFBEG"],
    correctAnswer: 1,
    topic: "Reasoning",
    difficulty: "Medium",
    explanation: "Each letter is shifted by +1 in the alphabet: P→Q, E→G, A→B, C→D, E→G",
  },

  // Coding Questions
  {
    questionText: "What is the output of: console.log(typeof typeof 1)?",
    options: ["number", "string", "object", "undefined"],
    correctAnswer: 1,
    topic: "Coding",
    difficulty: "Medium",
    explanation: "typeof 1 returns 'number' (string), typeof 'number' returns 'string'",
  },
  {
    questionText: "What will this code output? let a = [1,2,3]; a[3] = 4; console.log(a.length);",
    options: ["3", "4", "5", "undefined"],
    correctAnswer: 1,
    topic: "Coding",
    difficulty: "Easy",
    explanation: "When you assign to index 3, array length becomes 4",
  },
  {
    questionText: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correctAnswer: 1,
    topic: "Coding",
    difficulty: "Medium",
    explanation: "Binary search eliminates half the remaining elements with each comparison",
  },

  // Probability Questions
  {
    questionText: "What is the probability of getting a head in a single coin flip?",
    options: ["0.5", "0.25", "0.75", "1"],
    correctAnswer: 0,
    topic: "Probability",
    difficulty: "Easy",
    explanation: "In a fair coin, probability of heads = 1/2 = 0.5",
  },
  {
    questionText: "If two dice are rolled, what is the probability of getting a sum of 7?",
    options: ["1/6", "1/12", "1/4", "1/3"],
    correctAnswer: 0,
    topic: "Probability",
    difficulty: "Medium",
    explanation: "Favorable outcomes: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 outcomes. Total = 36. P = 6/36 = 1/6",
  },

  // Arithmetic Questions
  {
    questionText: "What is 15% of 200?",
    options: ["20", "30", "40", "50"],
    correctAnswer: 1,
    topic: "Arithmetic",
    difficulty: "Easy",
    explanation: "15% of 200 = (15/100) × 200 = 30",
  },
  {
    questionText: "The average of 5 numbers is 10. If 4 of them are 8, 9, 11, 12, what is the 5th number?",
    options: ["8", "9", "10", "11"],
    correctAnswer: 0,
    topic: "Arithmetic",
    difficulty: "Medium",
    explanation: "Sum of 5 numbers = 5 × 10 = 50. Sum of 4 = 8+9+11+12 = 40. 5th number = 50-40 = 10",
  },

  // Geometry Questions
  {
    questionText: "What is the area of a circle with radius 7 cm? (π ≈ 22/7)",
    options: ["154 cm²", "176 cm²", "198 cm²", "220 cm²"],
    correctAnswer: 0,
    topic: "Geometry",
    difficulty: "Easy",
    explanation: "Area = πr² = (22/7) × 49 = 154 cm²",
  },
  {
    questionText: "The sum of angles in a polygon with 6 sides is?",
    options: ["540°", "720°", "900°", "1080°"],
    correctAnswer: 1,
    topic: "Geometry",
    difficulty: "Medium",
    explanation: "Sum of angles = (n-2) × 180° = (6-2) × 180° = 720°",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing questions
    await Question.deleteMany({});
    console.log("✓ Cleared existing questions");

    // Insert sample questions
    await Question.insertMany(sampleQuestions);
    console.log(`✓ Inserted ${sampleQuestions.length} sample questions`);

    // Print summary
    const topics = await Question.distinct("topic");
    console.log(`✓ Topics: ${topics.join(", ")}`);

    const stats = await Question.aggregate([
      {
        $group: {
          _id: { topic: "$topic", difficulty: "$difficulty" },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.topic": 1, "_id.difficulty": 1 } },
    ]);

    console.log("\n✓ Question Distribution:");
    stats.forEach((stat) => {
      console.log(`  ${stat._id.topic} - ${stat._id.difficulty}: ${stat.count} questions`);
    });

    process.exit(0);
  } catch (error) {
    console.error("✗ Seed Error:", error.message);
    process.exit(1);
  }
};

seedDatabase();
