const HospitalAdmin = require("../models/HospitalAdmin");
const bcrypt = require("bcryptjs");

const sendHospitalAdminMail = require("../utils/sendEmail");

exports.createHospitalAdmin = async (req, res) => {
  try {
    const {
      hospital,
      name,
      email,
      password,
      permissions,
    } = req.body;

    const exists = await HospitalAdmin.findOne({
      email,
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Hospital Admin already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const admin = await HospitalAdmin.create({
      hospital,
      name,
      email,
      password: hashedPassword,
      permissions,
      firstLogin: true,
    });

    try {
  await sendHospitalAdminMail(
    email,
    name,
    password
  );
} catch (err) {
  console.log("Email sending failed:", err.message);
}

    res.status(201).json({
      success: true,
      message:
        "Hospital Admin Created Successfully. Email Sent.",
      admin,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
exports.getHospitalAdmins = async (req, res) => {
  try {
    const admins = await HospitalAdmin.find()
      .populate("hospital")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      admins,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// GET SINGLE HOSPITAL ADMIN
exports.getHospitalAdmin = async (req, res) => {
  try {
    const admin = await HospitalAdmin.findById(req.params.id).populate(
      "hospital"
    );

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Hospital Admin not found",
      });
    }

    res.json({
      success: true,
      admin,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// EDIT PERMISSIONS
exports.editPermissions = async (req, res) => {
  try {
    const admin = await HospitalAdmin.findById(req.params.id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Hospital Admin not found",
      });
    }

    admin.permissions = req.body.permissions;

    await admin.save();

    res.json({
      success: true,
      message: "Permissions Edited Successfully",
      admin,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};