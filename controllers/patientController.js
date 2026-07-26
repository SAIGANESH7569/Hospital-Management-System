const Patient = require("../models/Patient");
const User = require("../models/User");

// @desc    Get own patient profile
// @route   GET /api/patient/profile
// @access  Private (patient)
const getMyProfile = async (req, res) => {
  try {
    const patient = await Patient.findOne({ user: req.user._id }).populate("user", "-password");
    if (!patient) return res.status(404).json({ message: "Patient profile not found" });
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update own patient profile
// @route   PATCH /api/patient/profile
// @access  Private (patient)
const updateMyProfile = async (req, res) => {
  try {
    const { name, phone, dateOfBirth, gender, bloodGroup, address, emergencyContact, allergies, insuranceProvider, insurancePolicyNumber } = req.body;

    // Update user fields
    if (name || phone) {
      await User.findByIdAndUpdate(req.user._id, { name, phone });
    }

    const patient = await Patient.findOneAndUpdate(
      { user: req.user._id },
      { dateOfBirth, gender, bloodGroup, address, emergencyContact, allergies, insuranceProvider, insurancePolicyNumber },
      { new: true, runValidators: true }
    ).populate("user", "-password");

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get patient's appointments
// @route   GET /api/patient/appointments
// @access  Private (patient)
const getMyAppointments = async (req, res) => {
  try {
    const Appointment = require("../models/Appointment");
    const patient = await Patient.findOne({ user: req.user._id });
    if (!patient) return res.status(404).json({ message: "Patient not found" });

    const appointments = await Appointment.find({ patient: patient._id })
      .populate({ path: "doctor", populate: { path: "user", select: "name email" } })
      .sort({ appointmentDate: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMyProfile, updateMyProfile, getMyAppointments };
