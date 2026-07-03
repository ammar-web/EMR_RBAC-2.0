const Hospital = require("../models/Hospital");

exports.createHospital = async (req, res) => {
  try {
    const { hospitalName, address, status } = req.body;

    const hospital = await Hospital.create({
      hospitalName,
      address,
      status,
    });

    res.status(201).json({
      success: true,
      hospital,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find().sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      hospitals,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};