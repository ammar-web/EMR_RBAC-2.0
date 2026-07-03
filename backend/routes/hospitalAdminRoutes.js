const express = require("express");

const router = express.Router();

const {
  createHospitalAdmin,
  getHospitalAdmins,
  getHospitalAdmin,
  editPermissions,
} = require("../controllers/hospitalAdminController");

const { verifyHospitalAdmin } = require("../middleware/authMiddleware");

// Create Hospital Admin
router.post("/", createHospitalAdmin);

// View All Hospital Admins
router.get("/", verifyHospitalAdmin, getHospitalAdmins);

// Get Single Hospital Admin
router.get("/:id", verifyHospitalAdmin, getHospitalAdmin);

// Edit Permissions
router.put("/:id", verifyHospitalAdmin, editPermissions);

module.exports = router;