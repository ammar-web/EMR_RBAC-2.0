const express = require("express");

const router = express.Router();

const {
  platformLogin,
  hospitalAdminLogin,
  changePassword,
} = require("../controllers/authController");

const {
  verifyHospitalAdmin,
} = require("../middleware/authMiddleware");

router.post("/platform-login", platformLogin);

router.post("/hospital-login", hospitalAdminLogin);

router.put(
  "/change-password",
  verifyHospitalAdmin,
  changePassword
);

module.exports = router;