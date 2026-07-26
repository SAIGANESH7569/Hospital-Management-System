const Appointment = require("../models/Appointment");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");

// @desc    Book appointment
// @route   POST /api/appointment/book
// @access  Private (patient)
const bookAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDate, timeSlot, type, symptoms } = req.body;

    const patient = await Patient.findOne({ user: req.user._id });
    if (!patient) return res.status(404).json({ message: "Patient profile not found" });

    const doctor = await Doctor.findById(doctorId);
    if (!doctor || !doctor.isAvailable) return res.status(404).json({ message: "Doctor not available" });

    // Check if slot is already booked
    const slotTaken = await Appointment.findOne({
      doctor: doctorId,
      appointmentDate: new Date(appointmentDate),
      timeSlot,
      status: { $in: ["pending", "confirmed"] },
    });
    if (slotTaken) return res.status(400).json({ message: "This time slot is already booked" });

    const appointment = await Appointment.create({
      patient: patient._id,
      doctor: doctorId,
      appointmentDate: new Date(appointmentDate),
      timeSlot,
      type: type || "general",
      symptoms,
      consultationFee: doctor.consultationFee,
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel appointment
// @route   PATCH /api/appointment/cancel/:id
// @access  Private (patient)
const cancelAppointment = async (req, res) => {
  try {
    const patient = await Patient.findOne({ user: req.user._id });
    const appointment = await Appointment.findOne({ _id: req.params.id, patient: patient._id });

    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    if (appointment.status === "completed") return res.status(400).json({ message: "Cannot cancel completed appointment" });

    appointment.status = "cancelled";
    await appointment.save();
    res.json({ message: "Appointment cancelled", appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single appointment
// @route   GET /api/appointment/:id
// @access  Private
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate({ path: "patient", populate: { path: "user", select: "name email phone" } })
      .populate({ path: "doctor", populate: { path: "user", select: "name email" } });

    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { bookAppointment, cancelAppointment, getAppointmentById };
