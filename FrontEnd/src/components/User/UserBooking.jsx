import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function UserBooking() {
  const { id } = useParams(); // bus id
  const [bus, setBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [passengers, setPassengers] = useState([]);

  useEffect(() => {
    fetchBus();
  }, []);

  const fetchBus = async () => {
    const res = await axios.get(`http://localhost:5000/api/bus/${id}`);
    setBus(res.data);
  };

  // 🔥 select seat
  const toggleSeat = (seat) => {
    if (seat.isBooked) return;

    if (selectedSeats.includes(seat.seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat.seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seat.seatNumber]);
    }
  };

  // 🔥 handle booking
  const handleBooking = async () => {
    const payload = {
      busId: id,
      seats: selectedSeats,
      passengers: selectedSeats.map((s, i) => ({
        name: `Passenger ${i + 1}`,
        age: 25,
        gender: "Male",
      })),
      totalPrice: selectedSeats.length * 500,
    };

    await axios.post("http://localhost:5000/api/bookings", payload);

    alert("Booking Successful 🎉");
    fetchBus();
    setSelectedSeats([]);
  };

  if (!bus) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">{bus.busName}</h2>

      {/* 🔹 SEATS */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {bus.seatLayout?.seats.map((seat) => (
          <div
            key={seat.seatNumber}
            onClick={() => toggleSeat(seat)}
            className={`p-3 text-center cursor-pointer rounded 
              ${seat.isBooked ? "bg-red-500 text-white" : ""}
              ${selectedSeats.includes(seat.seatNumber) ? "bg-green-500 text-white" : "bg-gray-200"}
            `}
          >
            {seat.seatNumber}
          </div>
        ))}
      </div>

      {/* 🔹 BOOK BUTTON */}
      <button
        onClick={handleBooking}
        className="bg-blue-600 text-white px-6 py-2"
      >
        Book Seats ({selectedSeats.length})
      </button>
    </div>
  );
}

export default UserBooking;