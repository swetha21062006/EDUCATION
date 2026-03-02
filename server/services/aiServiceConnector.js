const axios = require("axios");
module.exports = axios.create({
  baseURL: process.env.AI_SERVICE_URL || "http://localhost:8000",
});
