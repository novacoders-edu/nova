const emailQueueModel = require("../models/emailQueue.model");
const sendMailHelper = require("./email");

const RETRY_INTERVAL_MS = 30_000;
const MAX_RETRY_DELAY_MS = 60 * 60 * 1000;
let queueTimer;
let isProcessing = false;

const queueEmail = async ({ to, subject, text, html }, error) => {
  return emailQueueModel.create({
    to,
    subject,
    text,
    html,
    lastError: error?.message || String(error || "Email delivery failed"),
  });
};

const retryDelay = (attempts) =>
  Math.min(2 ** Math.max(attempts - 1, 0) * RETRY_INTERVAL_MS, MAX_RETRY_DELAY_MS);

const processEmailQueue = async () => {
  if (isProcessing || !emailQueueModel.db.readyState) return;

  isProcessing = true;
  try {
    const queuedEmail = await emailQueueModel.findOneAndUpdate(
      {
        status: "pending",
        nextAttemptAt: { $lte: new Date() },
      },
      { $set: { status: "processing" } },
      { sort: { nextAttemptAt: 1, createdAt: 1 }, new: true },
    );

    if (!queuedEmail) return;

    try {
      await sendMailHelper(
        queuedEmail.to,
        queuedEmail.subject,
        queuedEmail.text,
        queuedEmail.html,
      );
      await queuedEmail.deleteOne();
      console.log(`Queued email sent to ${queuedEmail.to}`);
    } catch (error) {
      const attempts = queuedEmail.attempts + 1;
      await emailQueueModel.updateOne(
        { _id: queuedEmail._id },
        {
          $set: {
            status: "pending",
            attempts,
            lastError: error?.message || String(error),
            nextAttemptAt: new Date(Date.now() + retryDelay(attempts)),
          },
        },
      );
      console.warn(`Email remains queued for ${queuedEmail.to}:`, error.message);
    }
  } catch (error) {
    console.error("Email queue processing failed:", error);
  } finally {
    isProcessing = false;
  }
};

const startEmailQueue = () => {
  if (queueTimer) return;
  queueTimer = setInterval(processEmailQueue, RETRY_INTERVAL_MS);
  processEmailQueue();
};

module.exports = { queueEmail, startEmailQueue, processEmailQueue };
