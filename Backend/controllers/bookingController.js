import Booking from "../models/Booking.js";
import Bus from "../models/Bus.js";

// ✅ CREATE BOOKING
// export const createBooking = async (req, res) => {
//   try {
//     const { busId, seats, passengers, totalPrice } = req.body;

//     const bus = await Bus.findById(busId);

//     if (!bus) {
//       return res.status(404).json({ message: "Bus not found" });
//     }

//     // ✅ check already booked seats
//     const alreadyBooked = bus.seatLayout.seats.some(
//       (s) => seats.includes(s.seatNumber) && s.isBooked
//     );

//     if (alreadyBooked) {
//       return res.status(400).json({
//         message: "Some seats already booked ❌",
//       });
//     }

//     // ✅ update seats
//     bus.seatLayout.seats = bus.seatLayout.seats.map((s) => {
//       if (seats.includes(s.seatNumber)) {
//         return { ...s, isBooked: true };
//       }
//       return s;
//     });

//     await bus.save();

//     // ✅ create booking
//     const booking = await Booking.create({
//       user: req.user?.id || null,
//       bus: busId,
//       seats: seats.map((s) => ({ seatNumber: s })),
//       passengers,
//       totalPrice,
//     });

//     res.status(201).json({
//       message: "Booking successful 🎉",
//       booking,
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Booking failed",
//       error: error.message,
//     });
//   }
// };


import { sendTicketMail } from "../utils/sendTicketMail.js";
import User from "../models/User.js"; // if you store user email

export const createBooking = async (req, res) => {
  try {
    const { busId, seats, passengers, totalPrice } = req.body;

    const bus = await Bus.findById(busId);

    if (!bus) {
      return res.status(404).json({ message: "Bus not found" });
    }

    // ✅ check already booked seats
    const alreadyBooked = bus.seatLayout.seats.some(
      (s) => seats.includes(s.seatNumber) && s.isBooked
    );

    if (alreadyBooked) {
      return res.status(400).json({
        message: "Some seats already booked ❌",
      });
    }

    // ✅ update seats
    bus.seatLayout.seats = bus.seatLayout.seats.map((s) => {
      if (seats.includes(s.seatNumber)) {
        return { ...s, isBooked: true };
      }
      return s;
    });

    await bus.save();

    // ✅ create booking
    const booking = await Booking.create({
      user: req.user?.id || null,
      bus: busId,
      seats: seats.map((s) => ({ seatNumber: s })),
      passengers,
      totalPrice,
    });

    // ✅ GET USER EMAIL (IMPORTANT)
    let userEmail = "test@gmail.com"; // fallback

    if (req.user?.id) {
      const user = await User.findById(req.user.id);
      userEmail = user?.email;
    }

    // ✅ SEND EMAIL
    await sendTicketMail(userEmail, booking, bus);

    res.status(201).json({
      message: "Booking successful 🎉",
      booking,
    });

  } catch (error) {
    res.status(500).json({
      message: "Booking failed",
      error: error.message,
    });
  }
};

// ✅ GET MY BOOKINGS
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("bus", "busName busNumber");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ GET ALL BOOKINGS (ADMIN TABLE)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("bus", "busName busNumber route")
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};