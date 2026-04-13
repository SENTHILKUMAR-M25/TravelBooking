import { useLocation, useNavigate } from "react-router-dom";
import { Printer, Download, Home, CheckCircle2, QrCode, MapPin } from "lucide-react";

function Ticket() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <p className="text-slate-500 mb-4">Ticket details not found.</p>
        <button onClick={() => navigate("/")} className="text-blue-600 font-bold flex items-center gap-2 mx-auto">
          <Home size={18} /> Go Home
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6 font-sans">
      <div className="max-w-md mx-auto">
        
        {/* Success Header */}
        <div className="text-center mb-8 animate-in fade-in zoom-in duration-500">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="text-2xl font-black text-slate-900">Booking Confirmed!</h1>
          <p className="text-slate-500 text-sm">Your ticket is ready for the journey.</p>
        </div>

        {/* 🎫 THE TICKET */}
        <div className="relative bg-white rounded-[2rem] shadow-2xl shadow-slate-300/50 overflow-hidden">
          
          {/* Top Section */}
          <div className="bg-blue-600 p-8 text-white relative">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest">Booking ID</p>
                <h3 className="text-lg font-mono font-bold">#{state._id.slice(-8).toUpperCase()}</h3>
              </div>
              <div className="bg-white/20 p-2 rounded-lg">
                <QrCode size={32} />
              </div>
            </div>
            
            <div className="flex justify-between items-end">
              <div>
                <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest">Travel Date</p>
                <p className="font-bold">{new Date(state.bookingDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
              </div>
              <div className="text-right">
                <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest">Boarding Time</p>
                <p className="font-bold">{new Date(state.bookingDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
          </div>

          {/* Ticket Perforation (The "Cut" circles) */}
          <div className="relative h-6 bg-white">
             <div className="absolute -left-3 top-0 w-6 h-6 bg-slate-100 rounded-full"></div>
             <div className="absolute -right-3 top-0 w-6 h-6 bg-slate-100 rounded-full"></div>
             <div className="border-t-2 border-dashed border-slate-100 w-[85%] mx-auto mt-3"></div>
          </div>

          {/* Bottom Section */}
          <div className="p-8 space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex flex-col gap-1">
                <span className="text-slate-400 text-[10px] font-bold uppercase">Seats</span>
                <span className="text-xl font-black text-slate-900 tracking-tighter">
                  {state.seats.map(s => s.seatNumber).join(", ")}
                </span>
              </div>
              <div className="text-right flex flex-col gap-1">
                <span className="text-slate-400 text-[10px] font-bold uppercase">Amount Paid</span>
                <span className="text-xl font-black text-blue-600">₹{state.totalPrice}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50">
              <p className="text-slate-400 text-[10px] font-bold uppercase mb-3">Passenger Info</p>
              <div className="space-y-2">
                {state.passengers.map((p, i) => (
                  <div key={i} className="flex justify-between text-sm font-medium text-slate-700">
                    <span>{p.name}</span>
                    <span className="text-slate-400 text-xs">{p.age} • {p.gender}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instruction Badge */}
            <div className="flex gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
               <MapPin className="text-blue-500 shrink-0" size={18} />
               <p className="text-[11px] text-slate-500 leading-relaxed">
                 Please arrive at the boarding point 15 minutes before the departure time. Carry an ID proof.
               </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <button 
            onClick={() => window.print()}
            className="flex-1 flex items-center justify-center gap-2 bg-white text-slate-700 font-bold py-4 rounded-2xl border border-slate-200 shadow-sm hover:bg-slate-50 transition active:scale-95"
          >
            <Printer size={18} /> Print
          </button>
          <button 
            onClick={() => navigate("/")}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition active:scale-95"
          >
            <Home size={18} /> Back to Home
          </button>
        </div>
      </div>

      <style>{`
        @media print {
          button, .bg-slate-100 { display: none !important; }
          .max-w-md { max-width: 100% !important; margin: 0 !important; }
          .shadow-2xl { box-shadow: none !important; border: 1px solid #eee; }
        }
      `}</style>
    </div>
  );
}

export default Ticket;