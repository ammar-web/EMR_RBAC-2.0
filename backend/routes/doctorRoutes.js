
const express = require("express");
const router = express.Router();

const {
  createDoctor,
  getDoctors,
  deleteDoctor,
} = require("../controllers/doctorController");

const { verifyHospitalAdmin } = require("../middleware/authMiddleware");
const permission = require("../middleware/permissionMiddleware");

// Create Doctor
router.post(
  "/",
  verifyHospitalAdmin,
  permission("createDoctor"),
  createDoctor
);

// Get Doctors
router.get(
  "/",
  verifyHospitalAdmin,
  permission("viewDoctor"),
  getDoctors
);

// Delete Doctor
router.delete(
  "/:id",
  verifyHospitalAdmin,
  permission("deleteDoctor"),
  deleteDoctor
);

module.exports = router;