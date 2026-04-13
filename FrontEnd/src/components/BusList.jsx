import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { Bus, Clock, MapPin, ArrowRight, Star, Coffee, ShieldCheck } from "lucide-react";

function BusList() {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const from = query.get("from");
  const to = query.get("to");

  const fetchBuses = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/bus");
      const filtered = res.data.filter(
        (b) =>
          b.route?.sourceCity?.toLowerCase() === from?.toLowerCase() &&
          b.route?.destinationCity?.toLowerCase() === to?.toLowerCase()
      );
      setBuses(filtered);
    } catch (err) {
      console.error("Error fetching buses:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuses();
  }, [from, to]);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Search Summary Header */}
      <div className="bg-blue-600 pt-20 pb-10 px-6 text-white">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 text-2xl md:text-3xl font-bold">
              <span>{from}</span>
              <ArrowRight className="text-blue-200" />
              <span>{to}</span>
            </div>
            <p className="text-blue-100 mt-1">Available buses for your journey</p>
          </div>
          <button 
            onClick={() => navigate(-1)} 
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-xl text-sm transition"
          >
            Modify Search
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-6">
        {loading ? (
          <div className="bg-white p-12 rounded-3xl shadow-sm text-center">
            <div className="animate-spin w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-slate-500 font-medium">Finding the best routes...</p>
          </div>
        ) : buses.length > 0 ? (
          <div className="space-y-4">
            {buses.map((bus) => (
              <div 
                key={bus._id} 
                className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow group"
              >
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                  {/* Left: Bus Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <Star size={10} fill="currentColor" /> 4.8
                      </span>
                      <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{bus.busType}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {bus.busName}
                    </h3>
                    <p className="text-slate-400 text-sm mb-4">{bus.busNumber}</p>
                    
                    <div className="flex items-center gap-2 text-slate-500 text-xs">
                      <Coffee size={14} /> <span>Water & Snacks</span>
                      <span className="mx-1">•</span>
                      <ShieldCheck size={14} /> <span>GPS Tracked</span>
                    </div>
                  </div>

                  {/* Middle: Timing & Route */}
                  <div className="flex-[1.5] flex items-center justify-between border-y md:border-y-0 md:border-x border-slate-50 py-4 md:py-0 md:px-8">
                    <div className="text-center">
                      <div className="text-lg font-bold">{bus.schedule?.departureTime}</div>
                      <div className="text-xs text-slate-400 font-medium uppercase">{from}</div>
                    </div>
                    
                    <div className="flex-1 flex flex-col items-center px-4">
                      <div className="text-[10px] text-slate-400 font-bold mb-1 italic">{bus.schedule?.travelDuration || "6h 30m"}</div>
                      <div className="w-full h-[2px] bg-slate-100 relative">
                        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-2 h-2 rounded-full bg-slate-300"></div>
                        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-600"></div>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-lg font-bold">{bus.schedule?.arrivalTime}</div>
                      <div className="text-xs text-slate-400 font-medium uppercase">{to}</div>
                    </div>
                  </div>

                  {/* Right: Price & CTA */}
                  <div className="flex flex-col items-center justify-center md:min-w-[140px]">
                    <div className="text-xs text-slate-400 font-medium mb-1">Starts from</div>
                    <div className="text-2xl font-black text-slate-900 mb-4">₹799</div>
                    <button
                      onClick={() => navigate(`/seat/${bus._id}`)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg shadow-blue-100 transition-all active:scale-95 text-sm"
                    >
                      Select Seats
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl shadow-sm text-center border border-dashed border-slate-200">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
               <Bus size={40} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">No buses found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your travel dates or cities.</p>
            <button 
              onClick={() => navigate(-1)}
              className="mt-6 text-blue-600 font-bold hover:underline"
            >
              Go Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BusList;