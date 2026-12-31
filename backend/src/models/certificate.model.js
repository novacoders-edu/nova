const mongoose = require("mongoose");


const certificateSchema = new mongoose.Schema(
  {
    certificateId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },

    recipient: {
      name: {
        type: String,
        required: true,
        trim: true,
      },

      email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
      },

      college: {
        type: String,
        trim: true,
      },
    },

    certificateType: {
      type: String,
      required: true,
      enum: [
        "Internship",
        "Employment",
        "Participation",
        "Achievement",
        "Winner",
        "Runner-up",
        "Volunteer",
        "Organizer",
        "Coordinator",
        "Mentorship",
        "Training",
        "Workshop",
        "Course Completion",
        "Community Contribution",
        "Letter of Recommendation",
        "Other",
      ],
      index: true,
    },

    department: {
      type: String,
      trim: true,
    },

    role: {
      type: String,
      required: true,
      trim: true,
    },

    program: {
      name: {
        type: String,
        trim: true,
      },

      type: {
        type: String,
        enum: [
          "Event",
          "Internship",
          "Project",
          "Training",
          "Workshop",
          "Community",
          "Employment",
          "Other",
        ],
      },
    },

    endDate: {
      type: Date,
    },

    duration: {
      type: String,
      trim: true,
    },

 

    issueDate: {
      type: Date,
      default: Date.now,
      index: true,
    },

    issuedBy: {
      type: String,
      default: "Nova Coders",
      trim: true,
    },

    isValid: {
      type: Boolean,
      default: true,
    },

    certificateUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const certificateModel = mongoose.model("Certificate", certificateSchema);

module.exports = certificateModel;
