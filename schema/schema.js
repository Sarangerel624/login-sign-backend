import mongoose from "mongoose";

const emergencyContactType = new mongoose.Schema({
  relation: { type: String },
  phoneNumber: { type: String },
});
const connectToMongo = new mongoose.Schema({
  email: { type: String, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  password: { type: String, required: true },
  birthDate: {
    type: Date,
    required: false,
  },
  emergencyContact: {
    type: emergencyContactType,
    required: false,
  },
});

export const userModel = mongoose.model("users", connectToMongo);
