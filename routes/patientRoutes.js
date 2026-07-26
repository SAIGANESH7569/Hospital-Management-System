const express = require("express");
const router = express.Router();
const { getMyProfile, updateMyProfile, getMyAppointments } = require("../controllers/patientController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/profile", protect, authorizeRoles("patient"), getMyProfile);
router.patch("/profile", protect, authorizeRoles("patient"), updateMyProfile);
router.get("/appointments", protect, authorizeRoles("patient"), getMyAppointments);

module.exports = router;
