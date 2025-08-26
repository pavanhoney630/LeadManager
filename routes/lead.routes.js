const express = require("express");
const router = express.Router();
const {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
} = require("../controllers/lead.controller");

const {authToken} = require("../middleware/lead.middleware");

// Create a new lead
router.post("/create", createLead);

// Get all leads
router.get("/getAllLeads", authToken, getAllLeads);

// Get single lead by ID
router.get("/getLeadById/:LeadId",authToken, getLeadById);

// Update lead (status, info)
router.put("/updateLeadById/:LeadId", authToken,updateLead);

// Delete lead
router.delete("/deleteLeadbyId/:LeadId", authToken,deleteLead);

module.exports = router;
