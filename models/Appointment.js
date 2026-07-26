const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    appointmentId: { type: String, unique: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    appointmentDate: { type: Date, required: true },
    timeSlot: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
    type: {
      type: String,
      enum: ["general", "follow-up", "emergency", "specialist"],
      default: "general",
    },
    symptoms: String,
    notes: String,
    prescription: {
      medicines: [
        {
          name: String,
          dosage: String,
          duration: String,
        },
      ],
      advice: String,
      followUpDate: Date,
    },
    consultationFee: Number,
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "refunded"],
      default: "pending",
    },
  },
  { timestamps: true }
);

appointmentSchema.pre("save", async function (next) {
  if (!this.appointmentId) {
    const count = await mongoose.model("Appointment").countDocuments();
    this.appointmentId = `APT${String(count + 1).padStart(5, "0")}`;
  }
  next();
});

module.exports = mongoose.model("Appointment", appointmentSchema);
