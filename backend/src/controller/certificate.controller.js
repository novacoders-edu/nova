const certificateModel = require("../models/certificate.model");

// Handle certificate creation, bulk upload, and public verification logic.

// ADMIN: Add single certificate
const addCertificate = async (req, res) => {
  try {
    // Read incoming certificate details from the request body.
    const data = req.body;

    // Prevent duplicate certificate entries by certificate ID.
    const isDuplicate = await certificateModel.findOne({
      certificateId: data.certificateId,
    });
    if (isDuplicate) {
      return res.status(400).json({
        error: "Certificate with this ID already exists",
      });
    }

    // Save the certificate to the database.
    const cert = await certificateModel.create({
      ...data,
    });

    // Return the created certificate ID to the client.
    res.status(201).json({
      success: true,
      message: "Certificate created",
      certificateId: cert.certificateId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADMIN: Bulk upload
const bulkUploadCertificates = async (req, res) => {
  try {
    // Accept an array of certificate records for bulk insertion.
    const users = req.body; // array of certificates

    // Prepare the payload before saving in one batch.
    const preparedData = users.map((user) => {
      return {
        ...user,
      };
    });

    try {
      // Insert many certificates while allowing partial success on duplicates/validation issues.
      await certificateModel.insertMany(preparedData, { ordered: false });
      res.json({
        success: true,
        message: "Bulk certificates uploaded",
        count: preparedData.length,
      });
    } catch (bulkError) {
      // Handle duplicate key or validation errors from the batch upload.
      res.status(207).json({
        success: false,
        message: "Some certificates could not be uploaded",
        error: bulkError.writeErrors
          ? bulkError.writeErrors.map((e) => e.errmsg)
          : bulkError.message,
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUBLIC: Verify certificate
const verifyCertificate = async (req, res) => {
  try {
    // Support certificate verification via params or query string.
    const certificateId =
      req.params.id || req.query.certificateId || req.query.id;

    if (!certificateId) {
      return res.status(400).json({
        message: "Certificate ID required",
      });
    }

    // Fetch only valid, non-hidden certificate details for public verification.
    const cert = await certificateModel
      .findOne({
        certificateId,
        isValid: true,
      })
      .select("-_id name college eventName role issueDate issuedBy");

    if (!cert) {
      return res.status(404).json({
        valid: false,
        message: "Certificate not found or invalid",
      });
    }

    // Return certificate data if it is valid.
    res.json({
      valid: true,
      data: cert,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addCertificate,
  bulkUploadCertificates,
  verifyCertificate,
};
