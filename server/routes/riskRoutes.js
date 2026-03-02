const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/riskController");
router.post("/assess", ctrl.assess);
module.exports = router;
