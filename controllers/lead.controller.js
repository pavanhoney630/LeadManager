const Lead = require("../models/lead.model");
const jwt = require("jsonwebtoken");


// Create Lead
const createLead = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ success: false, message: "All required fields must be filled" });
    }

    const lead = await Lead.create({ name, email, phone, message });

    // Generate a token for this lead
    const token = jwt.sign(
      { leadId: lead._id, email: lead.email },
      process.env.JWT_SECRET,
      { expiresIn: "2h" } // token valid for 1 hour
    );

    res.status(201).json({
      success: true,
      message: "Lead created successfully",
      lead,
      token
    });
  } catch (error) {
    console.error("Error creating lead:", error);
    res.status(500).json({ success: false, message: "Failed to Create Lead", error: error.message });
  }
};

// Get All Leads
const getAllLeads = async (req, res) => {
  try {
    if(!req.user){
        res.status(401).json({
            success:false,
            message:"Token needed for access this resource"
        })
    }
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json({ success: true, message:"All Leads fetched successfully ",leads });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to Fetch Leads" });
  }
};

// Get Lead by ID
const getLeadById = async (req, res) => {
  try {
     if(!req.user){
        res.status(401).json({
            success:false,
            message:"Token needed for access this resource"
        })
    }
    const lead = await Lead.findById(req.params.LeadId).select("_id name email phone message status");
    if (!lead) return res.status(404).json({ success: false, message: "Lead not found" });
    res.json({ success: true, message:"Lead fetched sccessfully ",lead });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch Lead" });
  }
};

// Update Lead Status
const updateLead = async (req, res) => {
  try {
    // Check if user is authenticated
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Token needed to access this resource"
      });
    }

    // Only pick allowed fields from req.body
    const allowedUpdates = {};
    if (req.body.status) allowedUpdates.status = req.body.status;
    if (req.body.message) allowedUpdates.message = req.body.message;

    // Update the lead
    const lead = await Lead.findByIdAndUpdate(
      req.params.LeadId,
      allowedUpdates,
      { new: true } // Return the updated document
    );

    if (!lead) {
      return res.status(404).json({ success: false, message: "Lead not found" });
    }

    res.json({
      success: true,
      message: "Lead updated successfully",
      lead
    });
  } catch (error) {
    console.error("Failed to update lead:", error);
    res.status(500).json({ success: false, message: "Failed to Update Lead", error: error.message });
  }
};

// Delete Lead
const deleteLead = async (req, res) => {
  try {
     if(!req.user){
        res.status(401).json({
            success:false,
            message:"Token needed for access this resource"
        })
    }
    const lead = await Lead.findByIdAndDelete(req.params.LeadId);
    if (!lead) return res.status(404).json({ success: false, message: "Lead not found" });
    res.json({ success: true, message: "Lead deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to Delete Lead" });
  }
};

module.exports = {
createLead,
getAllLeads,
getLeadById,
updateLead,
deleteLead

}