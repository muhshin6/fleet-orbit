import mongoose, { Schema, Document } from "mongoose";

export interface IVehicle extends Document {
  registrationNumber: string;
  vehicleType: string;
  maxCapacityKg: number;
  currentPayloadKg: number;
  status: "available" | "assigned" | "maintenance";
}

const vehicleSchema = new Schema<IVehicle>(
  {
    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    vehicleType: {
      type: String,
      required: true,
      trim: true,
    },

    maxCapacityKg: {
      type: Number,
      required: true,
      min: 0.01,
    },

    currentPayloadKg: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: ["available", "assigned", "maintenance"],
      default: "available",
    },
  },
  { timestamps: true },
);

export const Vehicle =
  mongoose.models.Vehicle || mongoose.model<IVehicle>("Vehicle", vehicleSchema);
