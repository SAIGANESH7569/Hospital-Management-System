const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    patientId: { type: String, unique: true },
    dateOfBirth: { type: Date },
    gender: { type: String, enum: ["male", "female", "other"] },
    bloodGroup: { type: String, enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String,
    },
    emergencyContact: {
      name: String,
      phone: String,
      relation: String,
    },
    medicalHistory: [
      {
        condition: String,
        diagnosedOn: Date,
        notes: String,
      },
    ],
    allergies: [String],
    insuranceProvider: String,
    insurancePolicyNumber: String,
  },
  { timestamps: true }
);

// Auto-generate patientId
patientSchema.pre("save", async function (next) {
  if (!this.patientId) {
    const count = await mongoose.model("Patient").countDocuments();
    this.patientId = `PAT${String(count + 1).padStart(5, "0")}`;
  }
  next();
});

module.exports = mongoose.model("Patient", patientSchema);
