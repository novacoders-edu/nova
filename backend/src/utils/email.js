require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
  auth: {
    type: "OAuth2",
    user: process.env.EMAIL_USER,
    clientId: process.env.GOOGLE_CLIENT_ID || process.env.CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

transporter.verify((error) => {
  if (error) {
    console.error("Error connecting to email server:", error.message || error);
  } else {
    console.log("Email server is ready to send messages");
  }
});

const sendMailHelper = async (to, subject, text, html) => {
  try {
    if (
      !process.env.EMAIL_USER ||
      !(process.env.GOOGLE_CLIENT_ID || process.env.CLIENT_ID) ||
      !(process.env.GOOGLE_CLIENT_SECRET || process.env.CLIENT_SECRET) ||
      !process.env.REFRESH_TOKEN
    ) {
      throw new Error(
        "Email OAuth configuration is incomplete. Check EMAIL_USER, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and REFRESH_TOKEN.",
      );
    }

    const info = await transporter.sendMail({
      from: `"Nova Coders" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("Message sent: %s", info.messageId);
    if (info.messageId) {
      console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    }

    return info;
  } catch (error) {
    const message = error?.message || String(error);
    console.error("Error sending email:", message);
    throw new Error(message);
  }
};

module.exports = sendMailHelper;
module.exports.sendMailHelper = sendMailHelper;
module.exports.transporter = transporter;
