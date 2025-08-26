const express = require("express");
const cors = require("cors");

const app = express();

// ✅ Enable CORS for all origins(All allowed || we can strict the resource)
app.use(cors());

// ✅ Parse Json results
app.use(express.json());

// Variable Routes
const LeadRoutes = require('./routes/lead.routes')

// Lead Routes
app.use('/api/lead', LeadRoutes)

module.exports = app