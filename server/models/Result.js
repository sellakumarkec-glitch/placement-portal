const mongoose = require("mongoose");

// Schema for individual question result within a quiz attempt
const questionResultSchema = new mongoose.Schema({
  questionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Question",
    required: true,
  },
  selectedAnswer: {
    type: Number, // 0, 1, 2, or 3
    required: true,
  },
  isCorrect: {
    type: Boolean,
    required: true,
  },
  timeTaken: {
    type: Number, // in seconds
    required: true,
  },
});

// Main quiz result schema
const resultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    topic: {
      type: String,
      enum: ["Ratio", "Reasoning", "Coding", "Probability", "Arithmetic", "Geometry"],
      required: [true, "Topic is required"],
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
    },
    correctAnswers: {
      type: Number,
      required: true,
    },
    score: {
      type: Number,
      required: true,
    },
    accuracy: {
      type: Number, // percentage 0-100
      required: true,
    },
    totalTime: {
      type: Number, // in seconds
      required: true,
    },
    // Array of individual question results
    questionResults: [questionResultSchema],
    // Performance metrics
    avgTimePerQuestion: Number,
    passStatus: {
      type: String,
      enum: ["Pass", "Fail"],
      default: "Pass",
    },
    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for quick lookups
resultSchema.index({ userId: 1, createdAt: -1 });
resultSchema.index({ userId: 1, topic: 1 });

module.exports = mongoose.model("Result", resultSchema);
