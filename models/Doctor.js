const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    doctorId: { type: String, unique: true },
    specialization: { type: String, required: true },
    department: { type: String, required: true },
    qualification: [String],
    experience: { type: Number, default: 0 },
    licenseNumber: { type: String, required: true, unique: true },
    consultationFee: { type: Number, default: 0 },
    availableDays: [{ type: String, enum: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"] }],
    availableTimeSlots: [
      {
        startTime: String,
        endTime: String,
      },
    ],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalReviews: { type: Number, default: 0 },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

doctorSchema.pre("save", async function (next) {
  if (!this.doctorId) {
    const count = await mongoose.model("Doctor").countDocuments();
    this.doctorId = `DOC${String(count + 1).padStart(5, "0")}`;
  }
  next();
});

module.exports = mongoose.model("Doctor", doctorSchema);
