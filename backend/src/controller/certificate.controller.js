const certificateModel = require("../models/certificate.model");

const normalizeCertificate = (data) => {
  const { name, email, college, eventName, organization } = data;
  const recipient = data.recipient || { name, email, college };
  const program = data.program || (eventName ? { name: eventName, type: "Event" } : undefined);

  return {
    certificateId: data.certificateId,
    recipient,
    certificateType: data.certificateType || (name || eventName ? "Participation" : undefined),
    role: data.role,
    department: data.department || organization?.department,
    program: program && { name: program.name, type: program.type },
    issueDate: data.issueDate,
    endDate: data.endDate,
    duration: data.duration,
    issuedBy: data.issuedBy,
    isValid: data.isValid ?? true,
    certificateUrl: data.certificateUrl,
  };
};

const addCertificate = async (req, res) => {
  try {
    const data = normalizeCertificate(req.body);

    const isDuplicate = await certificateModel.findOne({
      certificateId: data.certificateId,
    });
    if (isDuplicate) {
      return res.status(400).json({
        error: "Certificate with this ID already exists",
      });
    }

    const cert = await certificateModel.create(data);

    res.status(201).json({
      success: true,
      message: "Certificate created",
      certificateId: cert.certificateId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const bulkUploadCertificates = async (req, res) => {
  try {
    const certificates = req.body;

    if (!Array.isArray(certificates) || certificates.length === 0) {
      return res.status(400).json({
        error: "A non-empty array of certificates is required",
      });
    }

    const preparedData = certificates.map(normalizeCertificate);

    try {
      await certificateModel.insertMany(preparedData, { ordered: false });
      res.json({
        success: true,
        message: "Bulk certificates uploaded",
        count: preparedData.length,
      });
    } catch (bulkError) {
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

const verifyCertificate = async (req, res) => {
  try {
    const certificateId =
      req.params.id || req.query.certificateId || req.query.id;

    if (!certificateId) {
      return res.status(400).json({
        message: "Certificate ID required",
      });
    }

    const cert = await certificateModel
      .findOne({
        certificateId,
        isValid: true,
      })
      .select(
        "-_id certificateId recipient.name recipient.college certificateType department program.name program.type role issueDate endDate duration issuedBy certificateUrl",
      )
      .lean();

    if (!cert) {
      return res.status(404).json({
        valid: false,
        message: "Certificate not found or invalid",
      });
    }

    const data = {
      ...cert,
      name: cert.recipient?.name,
      college: cert.recipient?.college,
      eventName: cert.program?.name,
    };

    res.json({
      valid: true,
      data,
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
