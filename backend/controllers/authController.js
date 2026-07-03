const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const HospitalAdmin = require("../models/HospitalAdmin");

// HARD CODED PLATFORM ADMIN CREDENTIALS
const PLATFORM_ADMIN = {
  email: "platform@emr.com",
  password: "platform123",
};

exports.platformLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔴 HARD CODED CHECK FOR PLATFORM ADMIN
    if (email === PLATFORM_ADMIN.email && password === PLATFORM_ADMIN.password) {
      const token = jwt.sign(
        {
          role: "platform-admin",
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        }
      );

      return res.json({
        success: true,
        token,
        role: "platform-admin",
        user: {
          email: PLATFORM_ADMIN.email,
          role: "platform-admin",
        },
      });
    }

    // if not matched
    return res.status(401).json({
      success: false,
      message: "Invalid Credentials",
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.hospitalAdminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await HospitalAdmin.findOne({
      email,
    }).populate("hospital");

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin Not Found",
      });
    }

    const match = await bcrypt.compare(
      password,
      admin.password
    );

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: "hospital-admin",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      success: true,
      token,
      admin,
      firstLogin: admin.firstLogin,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { password } = req.body;

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    await HospitalAdmin.findByIdAndUpdate(
      req.admin._id,
      {
        password: hashedPassword,
        firstLogin: false,
      }
    );

    res.json({
      success: true,
      message: "Password Changed Successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};