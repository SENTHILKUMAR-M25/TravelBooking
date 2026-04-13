import Bus from "../models/Bus.js";

// CREATE BUS
export const createBus = async (req, res) => {
  try {
    const data = req.body;

    // 🔥 VALIDATION
    if (!data.busName || !data.busNumber) {
      return res.status(400).json({ message: "Bus details missing" });
    }

    // 🚀 AUTO GENERATE SEATS
    const seats = [];
    for (let i = 1; i <= data.totalSeats; i++) {
      seats.push({
        seatNumber: `S${i}`,
        isBooked: false,
      });
    }

    const bus = await Bus.create({
      ...data,
      seatLayout: {
        rows: data.seatLayout.rows,
        columns: data.seatLayout.columns,
        seats,
      },
    });

    res.status(201).json({
      message: "Bus added successfully 🚍",
      bus,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating bus",
      error: error.message,
    });
  }
};

// GET ALL BUSES
export const getBuses = async (req, res) => {
  try {
    const buses = await Bus.find();
    res.json(buses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE BUS
export const getBusById = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);
    res.json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};