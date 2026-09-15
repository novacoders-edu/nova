const memberModel = require("../models/member.model");

// Handles member enrollment, listing, and removal requests.

// POST - Join member
const joinMember = async (req, res) => {
  try {
    // Log the incoming join request for debugging and monitoring.
    console.log("Received member join request:", req.body);

    // Extract member profile details from the request.
    const {
      fullName,
      email,
      phone,
      university,
      year,
      interests,
      motivation,
      experience,
      github,
      linkedin,
      newsletter,
    } = req.body;

    // Check if a member with the same email is already registered.
    console.log("Checking for existing member with email:", email);
    const existingMember = await memberModel.findOne({ email });
    if (existingMember) {
      console.log("Member already exists:", existingMember.email);
      return res.status(400).json({
        success: false,
        message: "Member already exists",
      });
    }

    // Create a new member document in the database.
    const newMember = new memberModel({
      fullName,
      email,
      phone,
      university,
      year,
      interests,
      motivation,
      experience,
      github,
      linkedin,
      newsletter,
    });

    console.log("Saving new member:", newMember);
    await newMember.save();
    console.log("Member saved successfully:", newMember._id);

    // Return the saved member details to the client.
    res.status(201).json({
      success: true,
      message: "Member joined successfully",
      data: newMember,
    });
  } catch (error) {
    console.error("Error joining member:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET - Get all members
const getAllMembers = async (req, res) => {
  try {
    // Read optional filters and pagination values from the query string.
    const { limit = 50, skip = 0, status } = req.query;

    // Build a filter object if status is provided.
    let query = {};
    if (status) {
      query.status = status;
    }

    // Fetch members using sorting and pagination.
    const members = await memberModel
      .find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const totalRecords = await memberModel.countDocuments(query);

    res.status(200).json({
      success: true,
      message: "Members retrieved successfully",
      data: {
        members,
        pagination: {
          totalRecords,
          limit: parseInt(limit),
          skip: parseInt(skip),
        },
      },
      count: members.length,
    });
  } catch (error) {
    console.error("Error getting members:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// DELETE - Delete member
const deleteMember = async (req, res) => {
  try {
    // Extract the member ID from the route param.
    const { id } = req.params;

    // Remove the member document from the database.
    const deletedMember = await memberModel.findByIdAndDelete(id);

    if (!deletedMember) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // Send success response after the deletion.
    res.status(200).json({
      success: true,
      message: "Member deleted successfully",
      data: deletedMember,
    });
  } catch (error) {
    console.error("Error deleting member:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  joinMember,
  getAllMembers,
  deleteMember,
};