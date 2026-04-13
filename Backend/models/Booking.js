import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    bus: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bus",
    },

    seats: [
      {
        seatNumber: String,
      },
    ],

    passengers: [
      {
        name: String,
        age: Number,
        gender: String,
      },
    ],

    totalPrice: Number,

    bookingDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);