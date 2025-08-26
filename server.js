const mongoose = require("mongoose");
const cors = require("cors");
const config = require("./config/db.config");
const app = require("./app");

app.use(cors());

// ✅ MongoDB Connection
mongoose
  .connect(config.mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ MongoDB connected");
    
    // Start server only after DB connection
    app.listen(config.port, () => {
      console.log(`✅ Server running at http://localhost:${config.port}`);
    });
  })
  .catch((err) => console.error("❌ MongoDB error:", err));

  module.exports = app
