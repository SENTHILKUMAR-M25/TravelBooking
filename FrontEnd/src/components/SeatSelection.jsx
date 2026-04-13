// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";

// function SeatSelection() {
//   const { id } = useParams();
//   const [bus, setBus] = useState(null);
//   const [selectedSeats, setSelectedSeats] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchBus();
//   }, []);

//   const fetchBus = async () => {
//     const res = await axios.get(`http://localhost:5000/api/bus/${id}`);
//     setBus(res.data);
//   };

//   const toggleSeat = (seat) => {
//     if (seat.isBooked) return;

//     if (selectedSeats.includes(seat.seatNumber)) {
//       setSelectedSeats(selectedSeats.filter((s) => s !== seat.seatNumber));
//     } else {
//       setSelectedSeats([...selectedSeats, seat.seatNumber]);
//     }
//   };

//   const handleContinue = () => {
//     navigate("/confirm", {
//       state: { bus, selectedSeats },
//     });
//   };

//   if (!bus) return <p>Loading...</p>;

//   return (
//     <div className="p-6">
//       <h2>{bus.busName}</h2>

//       <div className="grid grid-cols-4 gap-2">
//         {bus.seatLayout?.seats.map((seat) => (
//           <div
//             key={seat.seatNumber}
//             onClick={() => toggleSeat(seat)}
//             className={`p-3 text-center cursor-pointer
//               ${seat.isBooked ? "bg-red-500" : ""}
//               ${selectedSeats.includes(seat.seatNumber) ? "bg-green-500" : "bg-gray-200"}
//             `}
//           >
//             {seat.seatNumber}
//           </div>
//         ))}
//       </div>

//       <button
//         onClick={handleContinue}
//         className="bg-blue-600 text-white px-6 py-2 mt-4"
//       >
//         Continue
//       </button>
//     </div>
//   );
// }

// export default SeatSelection;



// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";
// import { Armchair, ChevronLeft, Info, ShipWheel,   } from "lucide-react";

// function SeatSelection() {
//   const { id } = useParams();
//   const [bus, setBus] = useState(null);
//   const [selectedSeats, setSelectedSeats] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchBus();
//   }, [id]);

//   const fetchBus = async () => {
//     try {
//       const res = await axios.get(`http://localhost:5000/api/bus/${id}`);
//       setBus(res.data);
//     } catch (err) {
//       console.error("Error fetching bus layout:", err);
//     }
//   };

//   const toggleSeat = (seatNumber, isBooked) => {
//     if (isBooked) return;
//     setSelectedSeats((prev) =>
//       prev.includes(seatNumber)
//         ? prev.filter((s) => s !== seatNumber)
//         : [...prev, seatNumber]
//     );
//   };

//   if (!bus) return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-50">
//       <div className="animate-pulse flex flex-col items-center gap-4">
//         <div className="w-12 h-12 bg-blue-200 rounded-full"></div>
//         <p className="text-slate-400 font-medium">Loading cabin layout...</p>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-slate-50 pb-24">
//       {/* Header */}
//       <div className="bg-white border-b border-slate-200 sticky top-0 z-10 px-6 py-4">
//         <div className="max-w-md mx-auto flex items-center gap-4">
//           <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition">
//             <ChevronLeft size={24} />
//           </button>
//           <div>
//             <h2 className="text-lg font-bold text-slate-900">{bus.busName}</h2>
//             <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{bus.busType} • Select your seats</p>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-md mx-auto px-6 py-8">
//         {/* Legend */}
//         <div className="flex justify-between items-center mb-10 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
//           <LegendItem color="bg-slate-200" label="Available" />
//           <LegendItem color="bg-blue-600" label="Selected" />
//           <LegendItem color="bg-slate-400" label="Sold" />
//         </div>

//         {/* Bus Cabin Map */}
//         <div className="bg-white rounded-[3rem] border-4 border-slate-200 p-8 relative shadow-inner">
//           {/* Front of Bus Indicator */}
//           <div className="flex justify-end mb-8 border-b-2 border-slate-100 pb-4">
//              <div className="text-slate-300 transform -rotate-12">
//              <ShipWheel size={32} />
//              </div>
//           </div>

//           {/* Seats Grid */}
//           <div className="grid grid-cols-5 gap-y-4 gap-x-2">
//             {bus.seatLayout?.seats.map((seat, index) => {
//               const isSelected = selectedSeats.includes(seat.seatNumber);
//               const isAisle = (index + 1) % 5 === 3; // Example: 2-aisle-2 configuration

//               if (isAisle) return <div key={`aisle-${index}`} className="w-8" />;

//               return (
//                 <button
//                   key={seat.seatNumber}
//                   disabled={seat.isBooked}
//                   onClick={() => toggleSeat(seat.seatNumber, seat.isBooked)}
//                   className={`relative flex flex-col items-center justify-center aspect-square rounded-xl transition-all duration-200 
//                     ${seat.isBooked ? "bg-slate-100 text-slate-300 cursor-not-allowed" : 
//                       isSelected ? "bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110" : 
//                       "bg-slate-50 text-slate-600 hover:bg-slate-200 border border-slate-200"}
//                   `}
//                 >
//                   <Armchair size={18} className={isSelected ? "animate-bounce" : ""} />
//                   <span className="text-[10px] font-bold mt-1">{seat.seatNumber}</span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Info Note */}
//         <div className="mt-8 flex gap-3 p-4 bg-blue-50 rounded-2xl text-blue-700 text-sm">
//           <Info size={18} className="shrink-0" />
//           <p>Click on an available seat to select it. You can select up to 6 seats at a time.</p>
//         </div>
//       </div>

//       {/* Floating Action Bar */}
//       {selectedSeats.length > 0 && (
//         <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-6 animate-in slide-in-from-bottom duration-300">
//           <div className="max-w-md mx-auto flex items-center justify-between">
//             <div>
//               <p className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Selected Seats</p>
//               <h3 className="text-lg font-extrabold text-blue-600">
//                 {selectedSeats.join(", ")}
//               </h3>
//             </div>
//             <button
//               onClick={handleContinue}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95"
//             >
//               Confirm Seats
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // Sub-components
// const LegendItem = ({ color, label }) => (
//   <div className="flex items-center gap-2">
//     <div className={`w-4 h-4 rounded-md ${color}`}></div>
//     <span className="text-xs font-medium text-slate-500">{label}</span>
//   </div>
// );

// export default SeatSelection;





import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Armchair, ChevronLeft, Info, ShipWheel } from "lucide-react";

function SeatSelection() {
  const { id } = useParams();
  const [bus, setBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBus();
  }, [id]);

  const fetchBus = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/bus/${id}`);
      setBus(res.data);
    } catch (err) {
      console.error("Error fetching bus layout:", err);
    }
  };

  // ✅ Seat selection logic (fixed)
  const toggleSeat = (seatNumber, isBooked) => {
    if (isBooked) return;

    setSelectedSeats((prev) => {
      if (prev.includes(seatNumber)) {
        return prev.filter((s) => s !== seatNumber);
      }

      if (prev.length >= 6) {
        alert("Maximum 6 seats allowed");
        return prev;
      }

      return [...prev, seatNumber];
    });
  };

  // ✅ FIXED: Continue handler
  const handleContinue = () => {
    navigate("/confirm", {
      state: {
        bus,
        selectedSeats,
      },
    });
  };

  // ✅ Loading UI
  if (!bus)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-blue-200 rounded-full"></div>
          <p className="text-slate-400 font-medium">
            Loading cabin layout...
          </p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10 px-6 py-4">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-slate-100 rounded-full transition"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {bus.busName}
            </h2>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
              {bus.busType} • Select your seats
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 py-8">
        {/* Legend */}
        <div className="flex justify-between items-center mb-10 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <LegendItem color="bg-slate-200" label="Available" />
          <LegendItem color="bg-blue-600" label="Selected" />
          <LegendItem color="bg-slate-400" label="Sold" />
        </div>

        {/* Bus Cabin */}
        <div className="bg-white rounded-[3rem] border-4 border-slate-200 p-8 relative shadow-inner">
          {/* Front indicator */}
          <div className="flex justify-end mb-8 border-b-2 border-slate-100 pb-4">
            <div className="text-slate-300 transform -rotate-12">
              <ShipWheel size={32} />
            </div>
          </div>

          {/* Seats */}
          <div className="grid grid-cols-5 gap-y-4 gap-x-2">
            {bus?.seatLayout?.seats?.map((seat, index) => {
              const isSelected = selectedSeats.includes(seat.seatNumber);
              const isAisle = (index + 1) % 5 === 3;

              if (isAisle)
                return <div key={`aisle-${index}`} className="w-8" />;

              return (
                <button
                  key={seat.seatNumber}
                  disabled={seat.isBooked}
                  onClick={() =>
                    toggleSeat(seat.seatNumber, seat.isBooked)
                  }
                  className={`relative flex flex-col items-center justify-center aspect-square rounded-xl transition-all duration-200 
                    ${
                      seat.isBooked
                        ? "bg-slate-100 text-slate-300 cursor-not-allowed"
                        : isSelected
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-200 border border-slate-200"
                    }
                  `}
                >
                  <Armchair
                    size={18}
                    className={isSelected ? "animate-bounce" : ""}
                  />
                  <span className="text-[10px] font-bold mt-1">
                    {seat.seatNumber}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Info */}
        <div className="mt-8 flex gap-3 p-4 bg-blue-50 rounded-2xl text-blue-700 text-sm">
          <Info size={18} className="shrink-0" />
          <p>
            Click on an available seat to select it. You can select up to 6
            seats at a time.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      {selectedSeats.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-6 animate-in slide-in-from-bottom duration-300">
          <div className="max-w-md mx-auto flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-tighter">
                Selected Seats
              </p>
              <h3 className="text-lg font-extrabold text-blue-600">
                {selectedSeats.join(", ")}
              </h3>
            </div>

            <button
              onClick={handleContinue}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95"
            >
              Confirm Seats
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// 🔹 Legend Component
const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-2">
    <div className={`w-4 h-4 rounded-md ${color}`}></div>
    <span className="text-xs font-medium text-slate-500">
      {label}
    </span>
  </div>
);

export default SeatSelection;