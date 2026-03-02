const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/attendanceController");
router.post("/", ctrl.record);
module.exports = router;
