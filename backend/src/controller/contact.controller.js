const contactModel = require("../models/contact.model");
const sendMailHelper = require("../utils/email");
const { queueEmail } = require("../utils/emailQueue");

// This controller handles website contact submissions and admin inbox management.
const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

// POST - Create contact message
const createContact = async (req, res) => {
  try {
    // Extract contact form fields from the request body.
    const {
      name,
      phone,
      email,
      businessName,
      serviceRequired,
      url,
      message,
    } = req.body;

    // Save the message to the database.
    const newContact = new contactModel({
      name,
      phone,
      email,
      businessName,
      serviceRequired,
      url,
      message,
    });

    await newContact.save();

    // Build the plain-text email content for the admin inbox.
    const emailBody = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      businessName ? `Business name: ${businessName}` : "",
      serviceRequired ? `Service required: ${serviceRequired}` : "",
      "",
      `Project details: ${message || "Not provided"}`,
      url ? `Website: ${url}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    // Prepare HTML email content for the admin team and the customer.
    const escapedMessage = escapeHtml(message || "Not provided").replace(
      /\r?\n/g,
      "<br>",
    );
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 650px; margin: auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
        <div style="background: #0f172a; color: #fff; padding: 18px;">
          <h2 style="margin: 0;">New Free Consultation Request</h2>
        </div>
        <div style="padding: 20px;">
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email || "Not provided")}</p>
          <p><strong>Business name:</strong> ${escapeHtml(businessName || "Not provided")}</p>
          <p><strong>Service required:</strong> ${escapeHtml(serviceRequired || "Not specified")}</p>
          ${url ? `<p><strong>Website:</strong> ${escapeHtml(url)}</p>` : ""}
          <hr />
          <h3>Project details</h3>
          <p>${escapedMessage}</p>
          <hr />
          <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
        </div>
      </div>
    `;

    const customerEmailHtml = email
      ? `
      <div style="font-family: Arial, sans-serif; max-width: 650px; margin: auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
        <div style="background: #2563eb; color: #fff; padding: 20px; text-align: center;">
          <h2 style="margin: 0;">Thank You, ${escapeHtml(name)}!</h2>
        </div>
        <div style="padding: 25px; line-height: 1.7;">
          <p>Hello <strong>${escapeHtml(name)}</strong>,</p>
          <p>Thank you for contacting <strong>Nova Coders</strong>. Your inquiry has been received successfully.</p>
          <p>Our team will review your request and respond as soon as possible.</p>
       
          <p style="margin-top: 16px;">Thank you for choosing <strong>Nova Coders</strong>.</p>
          <hr />
          <p style="font-size: 13px; color: #666;">Nova Coders Team</p>
        </div>
      </div>
    `
      : null;

    // Try both emails immediately when the customer supplies an email address.
    const emails = [
      {
        to: process.env.EMAIL_USER,
        subject: "New Free Consultation Request",
        text: emailBody,
        html: adminEmailHtml,
      },
    ];

    if (email) {
      emails.push({
        to: email,
        subject: "We've received your message | Nova Coders",
        text: "",
        html: customerEmailHtml,
      });
    }

    Promise.all(
      emails.map(async (emailJob) => {
        try {
          await sendMailHelper(
            emailJob.to,
            emailJob.subject,
            emailJob.text,
            emailJob.html,
          );
        } catch (error) {
          await queueEmail(emailJob, error);
          console.warn(`Email queued for retry: ${emailJob.to}`);
        }
      }),
    ).catch((error) => console.error("Contact email processing failed:", error));

    // Respond after saving; email delivery continues in the background.
    res.status(201).json({
      success: true,
      message: "Contact message received successfully. Our team will get back to you soon.",
      data: newContact,
      emailStatus: "processing",
    });
  } catch (error) {
    console.error("Error creating contact message:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// GET - Get all contact messages
const getAllContacts = async (req, res) => {
  try {
    // Read optional filters and pagination settings from the query string.
    const { status, page = 1, limit = 10 } = req.query;

    // Build a MongoDB query from the status filter if provided.
    const filter = {};
    if (status) {
      filter.status = status;
    }

    // Calculate the starting index for pagination.
    const skip = (page - 1) * limit;

    // Fetch contact messages with sorting and pagination.
    const contacts = await contactModel
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Count total matching records to support pagination metadata.
    const total = await contactModel.countDocuments(filter);

    res.status(200).json({
      success: true,
      message: "Contact messages retrieved successfully",
      data: contacts,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        count: contacts.length,
        totalRecords: total,
      },
    });
  } catch (error) {
    console.error("Error getting contact messages:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// DELETE - Delete contact message
const deleteContact = async (req, res) => {
  try {
    // Extract the contact ID from the route parameter.
    const { id } = req.params;

    // Remove the message from the database.
    const deletedContact = await contactModel.findByIdAndDelete(id);

    if (!deletedContact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
    }

    // Send a success response after deleting the record.
    res.status(200).json({
      success: true,
      message: "Contact message deleted successfully",
      data: deletedContact,
    });
  } catch (error) {
    console.error("Error deleting contact message:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  createContact,
  getAllContacts,
  deleteContact,
};
