const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    questionText: {
      type: String,
      required: [true, "Please provide the question"],
    },
    options: {
      type: [String],
      required: [true, "Please provide options"],
      validate: {
        validator: (v) => v.length === 4,
        message: "Must have exactly 4 options",
      },
    },
    correctAnswer: {
      type: Number, // 0, 1, 2, or 3 (index of correct option)
      required: [true, "Please provide the correct answer"],
      min: 0,
      max: 3,
    },
    explanation: {
      type: String,
      default: "",
    },
    topic: {
      type: String,
      enum: ["Ratio", "Reasoning", "Coding", "Probability", "Arithmetic", "Geometry"],
      required: [true, "Please provide a topic"],
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
    company: {
      type: String,
      default: "General",
    },
    // Analytics - updated when questions are used
    usageCount: {
      type: Number,
      default: 0,
    },
    correctPercentage: {
      type: Number,
      default: 0,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);
