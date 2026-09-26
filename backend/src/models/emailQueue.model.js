const mongoose = require("mongoose");

const emailQueueSchema = new mongoose.Schema(
  {
    to: { type: String, required: true, trim: true },
    subject: { type: String, required: true },
    text: { type: String, default: "" },
    html: { type: String, default: "" },
    attempts: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["pending", "processing"],
      default: "pending",
    },
    nextAttemptAt: { type: Date, default: Date.now },
    lastError: { type: String, default: null },
  },
  { timestamps: true },
);

emailQueueSchema.index({ status: 1, nextAttemptAt: 1 });

module.exports = mongoose.model("EmailQueue", emailQueueSchema);
