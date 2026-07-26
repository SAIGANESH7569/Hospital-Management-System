const express = require("express");
const router = express.Router();
const { getAllDoctors, getDoctorById, getMyProfile, updateMyProfile, getMyAppointments, updateAppointment } = require("../controllers/doctorController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/all", getAllDoctors);
router.get("/:id", getDoctorById);
router.get("/profile/me", protect, authorizeRoles("doctor"), getMyProfile);
router.patch("/profile/me", protect, authorizeRoles("doctor"), updateMyProfile);
router.get("/appointments/me", protect, authorizeRoles("doctor"), getMyAppointments);
router.patch("/appointment/:id", protect, authorizeRoles("doctor"), updateAppointment);

module.exports = router;
