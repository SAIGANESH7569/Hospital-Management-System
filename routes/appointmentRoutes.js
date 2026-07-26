const express = require("express");
const router = express.Router();
const { bookAppointment, cancelAppointment, getAppointmentById } = require("../controllers/appointmentController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/book", protect, authorizeRoles("patient"), bookAppointment);
router.patch("/cancel/:id", protect, authorizeRoles("patient"), cancelAppointment);
router.get("/:id", protect, getAppointmentById);

module.exports = router;
