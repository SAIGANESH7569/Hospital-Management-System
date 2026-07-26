const express = require("express");
const router = express.Router();
const { getAllUsers, getAllPatients, getPatientById, createDoctor, updateDoctor,
  deleteUser, getDashboardStats, getAllAppointments } = require("../controllers/adminController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const admin = [protect, authorizeRoles("admin")];

router.get("/stats", ...admin, getDashboardStats);
router.get("/users", ...admin, getAllUsers);
router.delete("/user/:id", ...admin, deleteUser);
router.get("/patients", ...admin, getAllPatients);
router.get("/patient/:id", ...admin, getPatientById);
router.post("/doctor", ...admin, createDoctor);
router.put("/doctor/:id", ...admin, updateDoctor);
router.get("/appointments", ...admin, getAllAppointments);

module.exports = router;
