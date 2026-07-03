const jwt = require("jsonwebtoken");
const HospitalAdmin = require("../models/HospitalAdmin");

exports.verifyHospitalAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Allow platform admin through
    if (decoded.role === "platform-admin") {
      req.admin = {
        role: "platform-admin",
      };
      return next();
    }

    const admin = await HospitalAdmin.findById(
      decoded.id
    );

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Hospital Admin not found",
      });
    }

    req.admin = admin;

    next();
  } catch (err) {
    res.status(401).json({
      success: false,
      message: "Invalid Token",
    });
  }
};