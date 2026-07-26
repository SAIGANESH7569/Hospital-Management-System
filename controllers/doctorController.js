const Doctor = require("../models/Doctor");
const User = require("../models/User");
const Appointment = require("../models/Appointment");

// @desc    Get all doctors (public)
// @route   GET /api/doctor/all
// @access  Public
const getAllDoctors = async (req, res) => {
  try {
    const { specialization, department, page = 1, limit = 10, search } = req.query;
    const query = { isAvailable: true };
    if (specialization) query.specialization = new RegExp(specialization, "i");
    if (department) query.department = new RegExp(department, "i");

    const doctors = await Doctor.find(query)
      .populate("user", "name email phone")
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ rating: -1 });

    const total = await Doctor.countDocuments(query);
    res.json({ total, page: Number(page), pages: Math.ceil(total / limit), doctors });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single doctor
// @route   GET /api/doctor/:id
// @access  Public
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate("user", "name email phone");
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get own doctor profile
// @route   GET /api/doctor/profile
// @access  Private (doctor)
const getMyProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id }).populate("user", "-password");
    if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update own doctor profile
// @route   PATCH /api/doctor/profile
// @access  Private (doctor)
const updateMyProfile = async (req, res) => {
  try {
    const { availableDays, availableTimeSlots, consultationFee, isAvailable } = req.body;
    const doctor = await Doctor.findOneAndUpdate(
      { user: req.user._id },
      { availableDays, availableTimeSlots, consultationFee, isAvailable },
      { new: true }
    ).populate("user", "-password");
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get doctor's appointments
// @route   GET /api/doctor/appointments
// @access  Private (doctor)
const getMyAppointments = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const { status, date } = req.query;
    const query = { doctor: doctor._id };
    if (status) query.status = status;
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      query.appointmentDate = { $gte: start, $lt: end };
    }

    const appointments = await Appointment.find(query)
      .populate({ path: "patient", populate: { path: "user", select: "name email phone" } })
      .sort({ appointmentDate: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update appointment (add prescription, complete)
// @route   PATCH /api/doctor/appointment/:id
// @access  Private (doctor)
const updateAppointment = async (req, res) => {
  try {
    const { status, prescription, notes } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status, prescription, notes },
      { new: true }
    );
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllDoctors, getDoctorById, getMyProfile, updateMyProfile, getMyAppointments, updateAppointment };
