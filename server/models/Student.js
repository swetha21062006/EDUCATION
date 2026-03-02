const mongoose = require("mongoose");
const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  riskScore: Number,
});
module.exports = mongoose.model("Student", StudentSchema);
