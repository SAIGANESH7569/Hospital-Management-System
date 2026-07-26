const User = require("../models/User");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (admin)
const getAllUsers = async (req, res) => {
  try {
    const { role, page = 1, limit = 10, search } = req.query;
    const query = {};
    if (role) query.role = role;
    if (search) query.$or = [{ name: new RegExp(search, "i") }, { email: new RegExp(search, "i") }];

    const users = await User.find(query)
      .select("-password")
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(query);
    res.json({ total, page: Number(page), pages: Math.ceil(total / limit), users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all patients
// @route   GET /api/admin/patients
// @access  Private (admin)
const getAllPatients = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const patients = await Patient.find()
      .populate("user", "-password")
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    const total = await Patient.countDocuments();
    res.json({ total, page: Number(page), pages: Math.ceil(total / limit), patients });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get patient by ID
// @route   GET /api/admin/patient/:id
// @access  Private (admin)
const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).populate("user", "-password");
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create doctor profile
// @route   POST /api/admin/doctor
// @access  Private (admin)
const createDoctor = async (req, res) => {
  try {
    const { name, email, password, phone, specialization, department, qualification,
      experience, licenseNumber, consultationFee, availableDays, availableTimeSlots } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ name, email, password, role: "doctor", phone });
    const doctor = await Doctor.create({
      user: user._id, specialization, department, qualification, experience,
      licenseNumber, consultationFee, availableDays, availableTimeSlots
    });

    res.status(201).json({ user: { _id: user._id, name, email, role: "doctor" }, doctor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update doctor
// @route   PUT /api/admin/doctor/:id
// @access  Private (admin)
const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate("user", "-password");
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/user/:id
// @access  Private (admin)
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deactivated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private (admin)
const getDashboardStats = async (req, res) => {
  try {
    const [totalPatients, totalDoctors, totalAppointments, pendingAppointments,
      completedAppointments, cancelledAppointments] = await Promise.all([
      Patient.countDocuments(),
      Doctor.countDocuments(),
      Appointment.countDocuments(),
      Appointment.countDocuments({ status: "pending" }),
      Appointment.countDocuments({ status: "completed" }),
      Appointment.countDocuments({ status: "cancelled" }),
    ]);

    res.json({
      totalPatients, totalDoctors, totalAppointments,
      pendingAppointments, completedAppointments, cancelledAppointments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all appointments (admin)
// @route   GET /api/admin/appointments
// @access  Private (admin)
const getAllAppointments = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = {};
    if (status) query.status = status;

    const appointments = await Appointment.find(query)
      .populate({ path: "patient", populate: { path: "user", select: "name email" } })
      .populate({ path: "doctor", populate: { path: "user", select: "name email" } })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Appointment.countDocuments(query);
    res.json({ total, page: Number(page), pages: Math.ceil(total / limit), appointments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllUsers, getAllPatients, getPatientById, createDoctor, updateDoctor, deleteUser, getDashboardStats, getAllAppointments };
