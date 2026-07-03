const express = require("express");
const router = express.Router();

const {
  createHospital,
  getHospitals,
} = require("../controllers/hospitalController");

const { verifyHospitalAdmin } = require("../middleware/authMiddleware");

// Public read (optional)
router.get("/", getHospitals);

// Protected create
router.post("/", verifyHospitalAdmin, createHospital);

module.exports = router;