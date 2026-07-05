const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  venue: {
    type: String,
    required: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  eligibility: {
    departments: [String],
    educationLevels: [{
        type: String,
        enum: ["undergraduate", "postgraduate"],
    }],
    gender: {
        type: String,
        enum: ["all", "male", "female", "other"],
        default: "all",
    },
    year: [Number],
    collegeOnly : {
        type: Boolean,
        default: false,
    },
    maxParticipants: {
        type: Number,
        default: 0,
    }  
  },
  status: {
    type: String,
    enum: ["upcoming" , "cancelled", "completed"],
    default: "upcoming",
    },
    isPaid:{
        type : Boolean, 
        default : false,
    },
    registrationFee: {
        type : Number,
        default : 0,
    },
    deadline: {
      type: Date,
  }

},{ timestamps: true });

eventSchema.index({ title: 1, date: 1, createdBy: 1 }, { unique: true })

module.exports = mongoose.model("Event", eventSchema);
