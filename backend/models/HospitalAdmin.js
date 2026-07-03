const mongoose = require("mongoose");

const hospitalAdminSchema = new mongoose.Schema(
  {
    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    permissions: {
      createDoctor: {
        type: Boolean,
        default: false,
      },

      viewDoctor: {
        type: Boolean,
        default: false,
      },

      deleteDoctor: {
        type: Boolean,
        default: false,
      },
    },

    firstLogin: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "HospitalAdmin",
  hospitalAdminSchema
);