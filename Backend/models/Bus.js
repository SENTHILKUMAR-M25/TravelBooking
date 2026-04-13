import mongoose from "mongoose";

const busSchema = new mongoose.Schema(
  {
    // 🔹 Bus Details
    busName: { type: String, required: true },
    busNumber: { type: String, required: true, unique: true },
    busType: {
      type: String,
      enum: ["AC", "Non-AC", "Sleeper", "Seater"],
      required: true,
    },
    totalSeats: { type: Number, required: true },

    // 🔹 Seat Layout (important for UI)
    seatLayout: {
      rows: Number,
      columns: Number,
      seats: [
        {
          seatNumber: String,
          isBooked: { type: Boolean, default: false },
        },
      ],
    },

    // 🔹 Operator Details
    operator: {
      operatorName: String,
      phone: String,
      email: String,
    },

    // 🔹 Route Details
    route: {
      sourceCity: String,
      destinationCity: String,
      boardingPoints: [String],
      droppingPoints: [String],
      routeStops: [String],
    },

    // 🔹 Schedule
    schedule: {
      departureTime: String,
      arrivalTime: String,
      travelDuration: String,
      runningDays: [String], // ["Mon", "Tue"]
    },

    // 🔹 Linked Company (VERY IMPORTANT)
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Bus", busSchema);