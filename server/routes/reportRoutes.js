const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/reportController");
router.get("/generate", ctrl.generate);
module.exports = router;
