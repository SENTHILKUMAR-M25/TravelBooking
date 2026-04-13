import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Calendar, Search, ArrowLeftRight, Navigation } from "lucide-react";

function Home() {
  const [search, setSearch] = useState({
    from: "",
    to: "",
    date: "",
  });

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.from || !search.to) return alert("Please enter both cities");
    navigate(`/buses?from=${search.from}&to=${search.to}&date=${search.date}`);
  };

  const swapCities = () => {
    setSearch({ ...search, from: search.to, to: search.from });
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center font-sans">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 to-blue-900/90 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl px-6">
        {/* Hero Text */}
        <div className="text-center mb-12 text-white">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
            Wherever you go, <br /> <span className="text-blue-400">go with Vayu.</span>
          </h1>
          <p className="text-lg text-blue-100/80">Book premium bus tickets at the best prices.</p>
        </div>

        {/* Search Engine Card */}
        <div className="bg-white p-2 md:p-4 rounded-[2.5rem] shadow-2xl">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-2">
            
            {/* Source Input */}
            <div className="md:col-span-4 relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                <MapPin size={20} />
              </div>
              <input 
                placeholder="From City" 
                value={search.from}
                className="w-full pl-12 pr-4 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-semibold"
                onChange={(e) => setSearch({...search, from: e.target.value})}
              />
            </div>

            {/* Swap Button */}
            <div className="hidden md:flex items-center justify-center -mx-4 z-20">
              <button 
                type="button"
                onClick={swapCities}
                className="bg-white p-2 rounded-full border border-slate-100 shadow-md hover:shadow-lg hover:scale-110 active:scale-95 transition-all text-blue-600"
              >
                <ArrowLeftRight size={18} />
              </button>
            </div>

            {/* Destination Input */}
            <div className="md:col-span-4 relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                <Navigation size={20} />
              </div>
              <input 
                placeholder="To City" 
                value={search.to}
                className="w-full pl-12 pr-4 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-semibold"
                onChange={(e) => setSearch({...search, to: e.target.value})}
              />
            </div>

            {/* Date Input */}
            <div className="md:col-span-3 relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                <Calendar size={20} />
              </div>
              <input 
                type="date" 
                className="w-full pl-12 pr-4 py-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-semibold cursor-pointer"
                onChange={(e) => setSearch({...search, date: e.target.value})}
              />
            </div>

            {/* Search Button */}
            <div className="md:col-span-1">
              <button 
                type="submit"
                className="w-full h-full aspect-square bg-blue-600 hover:bg-blue-700 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 transition-all active:scale-95 group"
              >
                <Search size={24} className="group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </form>
        </div>

        {/* Quick Suggestions / Features */}
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <FeatureBadge icon={<Search size={14} />} text="Verified Operators" />
          <FeatureBadge icon={<Search size={14} />} text="Track My Bus" />
          <FeatureBadge icon={<Search size={14} />} text="Easy Cancellations" />
        </div>
      </div>
    </div>
  );
}

const FeatureBadge = ({ icon, text }) => (
  <div className="flex items-center gap-2 text-white/60 text-sm font-medium hover:text-white transition-colors cursor-default">
    <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
      {icon}
    </div>
    {text}
  </div>
);

export default Home;