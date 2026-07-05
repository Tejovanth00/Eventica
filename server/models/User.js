const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["student", "admin", "clubhead"],
    default: "student",
  },
  department: {
    type: String,
  },
  educationLevel: {
    type: String,
    enum: ["undergraduate", "postgraduate"],
  },
  year: {
    type: Number,
  },
  gender: {
    type: String,
  },
  rollno: {
    type: String,
    unique: true,
  },
  college: {
    type: String,
  },
  
},{ timestamps: true });

module.exports = mongoose.model("User", userSchema);
