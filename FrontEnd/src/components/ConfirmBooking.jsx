// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";

// function ConfirmBooking() {
//   const { state } = useLocation();
//   const navigate = useNavigate();

//   const handleBooking = async () => {
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/booking", // ✅ FIXED
//         {
//           busId: state.bus._id,
//           seats: state.selectedSeats,
//           passengers: state.selectedSeats.map((s) => ({
//             name: "Passenger",
//             age: 25,
//             gender: "Male",
//           })),
//           totalPrice: state.selectedSeats.length * 500,
//         }
//       );

//       alert("Booking Success 🎉");

//       navigate("/ticket", {
//         state: res.data.booking,
//       });

//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Booking Failed");
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">Confirm Booking</h2>

//       <p>Bus: {state.bus.busName}</p>
//       <p>Seats: {state.selectedSeats.join(", ")}</p>

//       <button
//         onClick={handleBooking}
//         className="bg-green-600 text-white px-6 py-2 mt-4"
//       >
//         Confirm & Pay
//       </button>
//     </div>
//   );
// }

// export default ConfirmBooking;


import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { ChevronLeft, ShieldCheck, User, CreditCard, Ticket, ArrowRight } from "lucide-react";

function ConfirmBooking() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Initialize passenger state based on selected seats
  const [passengers, setPassengers] = useState(
    state?.selectedSeats.map((seat) => ({
      seatNumber: seat,
      name: "",
      age: "",
      gender: "Male",
    })) || []
  );

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const totalPrice = state?.selectedSeats.length * 799; // Using consistent pricing

  const handleBooking = async () => {
    // Basic Validation
    if (passengers.some(p => !p.name || !p.age)) {
      return alert("Please fill all passenger details");
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/booking", {
        busId: state.bus._id,
        seats: state.selectedSeats,
        passengers: passengers,
        totalPrice: totalPrice,
      });

      alert("Booking Confirmed! 🎊");
      navigate("/ticket", { state: res.data.booking });
    } catch (err) {
      alert(err.response?.data?.message || "Booking Failed");
    } finally {
      setLoading(false);
    }
  };

  if (!state) return <div className="p-10 text-center">No booking data found.</div>;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-600 font-medium hover:text-blue-600 transition">
            <ChevronLeft size={20} /> Back
          </button>
          <div className="flex items-center gap-2 text-green-600 font-bold text-sm">
            <ShieldCheck size={18} /> Secure Checkout
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Passenger Details */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Passenger Details</h2>
          
          {passengers.map((p, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-2 mb-4 text-blue-600">
                <User size={18} />
                <span className="font-bold text-sm uppercase tracking-wider">Seat {p.seatNumber}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1.5 flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter name"
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition"
                    value={p.name}
                    onChange={(e) => handlePassengerChange(idx, "name", e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Age</label>
                  <input 
                    type="number" 
                    placeholder="Age"
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition"
                    value={p.age}
                    onChange={(e) => handlePassengerChange(idx, "age", e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Gender</label>
                  <select 
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition"
                    value={p.gender}
                    onChange={(e) => handlePassengerChange(idx, "gender", e.target.value)}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Order Summary */}
        <div className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Summary</h2>
          
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                <Ticket size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 leading-tight">{state.bus.busName}</h3>
                <p className="text-xs text-slate-400 font-medium">{state.bus.busType}</p>
              </div>
            </div>

            <div className="space-y-4 border-y border-slate-50 py-6 my-6">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Route</span>
                <span className="font-bold text-slate-800">{state.bus.route.sourceCity} <ArrowRight size={12} className="inline mx-1"/> {state.bus.route.destinationCity}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Selected Seats</span>
                <span className="font-bold text-blue-600 tracking-wider">{state.selectedSeats.join(", ")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Base Fare (x{state.selectedSeats.length})</span>
                <span className="font-bold text-slate-800">₹{totalPrice}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-8">
              <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Total Amount</span>
              <span className="text-3xl font-black text-slate-900">₹{totalPrice}</span>
            </div>

            <button
              onClick={handleBooking}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:bg-slate-300"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <> <CreditCard size={20} /> Pay & Confirm </>
              )}
            </button>
            
            <p className="text-[10px] text-center text-slate-400 mt-4 px-4 leading-relaxed">
              By clicking confirm, you agree to our Terms & Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmBooking;