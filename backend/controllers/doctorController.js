const Doctor = require("../models/Doctor");
const bcrypt = require("bcryptjs");

exports.createDoctor = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await Doctor.findOne({ email });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Doctor already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = await Doctor.create({
      hospital: req.admin.hospital._id,
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      doctor,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({
      hospital: req.admin.hospital._id,
    });

    res.json({
      success: true,
      doctors,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Doctor Deleted",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};