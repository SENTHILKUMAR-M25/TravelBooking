// import { useState, useEffect } from "react";
// import axios from "axios";
// import { Bus, User, MapPin, Clock, Plus, List, Phone, Mail, LayoutGrid } from "lucide-react";

// function BusAdmin() {
//   const [form, setForm] = useState({
//     busName: "", busNumber: "", busType: "AC", totalSeats: "",
//     rows: "", columns: "", operatorName: "", phone: "",
//     email: "", sourceCity: "", destinationCity: "", boardingPoints: "",
//     droppingPoints: "", routeStops: "", departureTime: "",
//     arrivalTime: "", travelDuration: "", runningDays: "",
//   });

//   const [buses, setBuses] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchBuses = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/bus");
//       setBuses(res.data);
//     } catch (err) { console.error(err); }
//   };

//   useEffect(() => { fetchBuses(); }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const payload = {
//         busName: form.busName,
//         busNumber: form.busNumber,
//         busType: form.busType,
//         totalSeats: Number(form.totalSeats),
//         seatLayout: { rows: Number(form.rows), columns: Number(form.columns) },
//         operator: { operatorName: form.operatorName, phone: form.phone, email: form.email },
//         route: {
//           sourceCity: form.sourceCity,
//           destinationCity: form.destinationCity,
//           boardingPoints: form.boardingPoints.split(",").map(s => s.trim()),
//           droppingPoints: form.droppingPoints.split(",").map(s => s.trim()),
//           routeStops: form.routeStops.split(",").map(s => s.trim()),
//         },
//         schedule: {
//           departureTime: form.departureTime,
//           arrivalTime: form.arrivalTime,
//           travelDuration: form.travelDuration,
//           runningDays: form.runningDays.split(",").map(s => s.trim()),
//         },
//       };

//       await axios.post("http://localhost:5000/api/bus", payload);
//       alert("Bus Added Successfully 🚍");
//       // Reset logic...
//       fetchBuses();
//     } catch (err) {
//       alert(err.response?.data?.message || "Error adding bus");
//     } finally { setLoading(false); }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
//       <div className="max-w-6xl mx-auto">
        
//         {/* Header */}
//         <div className="flex items-center gap-3 mb-8">
//           <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-200">
//             <Bus size={28} />
//           </div>
//           <div>
//             <h1 className="text-3xl font-extrabold tracking-tight">Fleet Management</h1>
//             <p className="text-slate-500">Configure new routes and manage your transport inventory.</p>
//           </div>
//         </div>

//         {/* 🔹 ENHANCED FORM */}
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
//             {/* Bus & Layout Details */}
//             <SectionCard title="Bus Details" icon={<Bus className="text-blue-500" size={20} />}>
//               <div className="grid grid-cols-2 gap-3">
//                 <Input label="Bus Name" name="busName" value={form.busName} onChange={handleChange} />
//                 <Input label="Bus Number" name="busNumber" value={form.busNumber} onChange={handleChange} />
//                 <div className="flex flex-col gap-1">
//                     <label className="text-xs font-semibold text-slate-500 uppercase ml-1">Type</label>
//                     <select name="busType" value={form.busType} onChange={handleChange} className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition">
//                         <option>AC</option><option>Non-AC</option><option>Sleeper</option><option>Seater</option>
//                     </select>
//                 </div>
//                 <Input label="Total Seats" name="totalSeats" type="number" value={form.totalSeats} onChange={handleChange} />
//                 <Input label="Rows" name="rows" type="number" value={form.rows} onChange={handleChange} />
//                 <Input label="Cols" name="columns" type="number" value={form.columns} onChange={handleChange} />
//               </div>
//             </SectionCard>

//             {/* Operator Info */}
//             <SectionCard title="Operator Contact" icon={<User className="text-blue-500" size={20} />}>
//               <div className="space-y-3">
//                 <Input label="Operator Name" name="operatorName" value={form.operatorName} onChange={handleChange} />
//                 <div className="grid grid-cols-2 gap-3">
//                   <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
//                   <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
//                 </div>
//               </div>
//             </SectionCard>

//             {/* Route Details */}
//             <SectionCard title="Route Information" icon={<MapPin className="text-blue-500" size={20} />}>
//               <div className="space-y-3">
//                 <div className="grid grid-cols-2 gap-3">
//                   <Input label="From" name="sourceCity" value={form.sourceCity} onChange={handleChange} />
//                   <Input label="To" name="destinationCity" value={form.destinationCity} onChange={handleChange} />
//                 </div>
//                 <Input label="Boarding Points" name="boardingPoints" placeholder="City A, City B..." value={form.boardingPoints} onChange={handleChange} />
//                 <Input label="Dropping Points" name="droppingPoints" placeholder="City X, City Y..." value={form.droppingPoints} onChange={handleChange} />
//               </div>
//             </SectionCard>

//             {/* Schedule Details */}
//             <SectionCard title="Schedule & Timing" icon={<Clock className="text-blue-500" size={20} />}>
//               <div className="space-y-3">
//                 <div className="grid grid-cols-2 gap-3">
//                   <Input label="Departure" name="departureTime" type="time" value={form.departureTime} onChange={handleChange} />
//                   <Input label="Arrival" name="arrivalTime" type="time" value={form.arrivalTime} onChange={handleChange} />
//                 </div>
//                 <Input label="Duration (e.g. 12h 30m)" name="travelDuration" value={form.travelDuration} onChange={handleChange} />
//                 <Input label="Running Days" name="runningDays" placeholder="Mon, Wed, Fri" value={form.runningDays} onChange={handleChange} />
//               </div>
//             </SectionCard>
//           </div>

//           <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 active:scale-95">
//             {loading ? <span className="animate-pulse">Processing...</span> : <><Plus size={20}/> Register New Bus</>}
//           </button>
//         </form>

//         {/* 🔹 ENHANCED TABLE */}
//         <div className="mt-16 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
//           <div className="p-6 border-b border-slate-50 flex items-center gap-2">
//             <List className="text-blue-600" size={20} />
//             <h2 className="text-xl font-bold">Active Fleet</h2>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse">
//               <thead>
//                 <tr className="bg-slate-50/50 text-slate-500 uppercase text-[10px] font-bold tracking-widest">
//                   <th className="px-6 py-4">Bus / Number</th>
//                   <th className="px-6 py-4">Type</th>
//                   <th className="px-6 py-4">Capacity</th>
//                   <th className="px-6 py-4">Route</th>
//                   <th className="px-6 py-4">Timing</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-50">
//                 {buses.map((bus) => (
//                   <tr key={bus._id} className="hover:bg-blue-50/30 transition-colors">
//                     <td className="px-6 py-4">
//                       <div className="font-bold text-slate-800">{bus.busName}</div>
//                       <div className="text-xs text-slate-400">{bus.busNumber}</div>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase">
//                         {bus.busType}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4">
//                         <div className="flex items-center gap-1 text-slate-600">
//                             <LayoutGrid size={14} /> {bus.totalSeats} Seats
//                         </div>
//                     </td>
//                     <td className="px-6 py-4">
//                       <div className="text-sm font-medium">
//                         {bus.route?.sourceCity} <span className="text-blue-400 mx-1">→</span> {bus.route?.destinationCity}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 text-sm text-slate-600 font-medium">
//                       {bus.schedule?.departureTime} - {bus.schedule?.arrivalTime}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Sub-components for cleaner code
// const SectionCard = ({ title, icon, children }) => (
//   <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
//     <div className="flex items-center gap-2 mb-4">
//       {icon}
//       <h3 className="font-bold text-slate-700">{title}</h3>
//     </div>
//     {children}
//   </div>
// );

// const Input = ({ label, ...props }) => (
//   <div className="flex flex-col gap-1">
//     <label className="text-xs font-semibold text-slate-500 uppercase ml-1">{label}</label>
//     <input {...props} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition" />
//   </div>
// );

// export default BusAdmin;




import { useState, useEffect } from "react";
import axios from "axios";
import { Bus, User, MapPin, Clock, Plus, List, Phone, Mail, LayoutGrid, X } from "lucide-react";

function BusAdmin() {
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    busName: "", busNumber: "", busType: "AC", totalSeats: "",
    rows: "", columns: "", operatorName: "", phone: "",
    email: "", sourceCity: "", destinationCity: "", boardingPoints: "",
    droppingPoints: "", routeStops: "", departureTime: "",
    arrivalTime: "", travelDuration: "", runningDays: "",
  });

  const fetchBuses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bus");
      setBuses(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchBuses(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        busName: form.busName,
        busNumber: form.busNumber,
        busType: form.busType,
        totalSeats: Number(form.totalSeats),
        seatLayout: { rows: Number(form.rows), columns: Number(form.columns) },
        operator: { operatorName: form.operatorName, phone: form.phone, email: form.email },
        route: {
          sourceCity: form.sourceCity,
          destinationCity: form.destinationCity,
          boardingPoints: form.boardingPoints.split(",").map(s => s.trim()),
          droppingPoints: form.droppingPoints.split(",").map(s => s.trim()),
          routeStops: form.routeStops.split(",").map(s => s.trim()),
        },
        schedule: {
          departureTime: form.departureTime,
          arrivalTime: form.arrivalTime,
          travelDuration: form.travelDuration,
          runningDays: form.runningDays.split(",").map(s => s.trim()),
        },
      };

      await axios.post("http://localhost:5000/api/bus", payload);
      alert("Bus Added Successfully 🚍");
      setIsModalOpen(false); // Close modal on success
      fetchBuses();
    } catch (err) {
      alert(err.response?.data?.message || "Error adding bus");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Header & Trigger Button */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-200">
              <Bus size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Fleet Management</h1>
              <p className="text-slate-500">Manage your transport inventory and schedules.</p>
            </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95"
          >
            <Plus size={20} /> Add New Bus
          </button>
        </div>

        {/* 🔹 POPUP MODAL */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <div 
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
              onClick={() => setIsModalOpen(false)}
            ></div>
            
            {/* Modal Content */}
            <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl p-6 md:p-10 animate-in zoom-in-95 duration-300">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full text-slate-400 transition"
              >
                <X size={24} />
              </button>

              <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <Plus className="text-blue-600" /> New Bus Registration
              </h2>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <SectionCard title="Bus Details" icon={<Bus className="text-blue-500" size={20} />}>
                    <div className="grid grid-cols-2 gap-3">
                      <Input label="Bus Name" name="busName" value={form.busName} onChange={handleChange} />
                      <Input label="Bus Number" name="busNumber" value={form.busNumber} onChange={handleChange} />
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-slate-400 uppercase ml-1">Type</label>
                        <select name="busType" value={form.busType} onChange={handleChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
                          <option>AC</option><option>Non-AC</option><option>Sleeper</option><option>Seater</option>
                        </select>
                      </div>
                      <Input label="Total Seats" name="totalSeats" type="number" value={form.totalSeats} onChange={handleChange} />
                    </div>
                  </SectionCard>

                  <SectionCard title="Operator Info" icon={<User className="text-blue-500" size={20} />}>
                    <div className="space-y-3">
                      <Input label="Name" name="operatorName" value={form.operatorName} onChange={handleChange} />
                      <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
                    </div>
                  </SectionCard>

                  <SectionCard title="Route" icon={<MapPin className="text-blue-500" size={20} />}>
                    <div className="grid grid-cols-2 gap-3">
                      <Input label="Source" name="sourceCity" value={form.sourceCity} onChange={handleChange} />
                      <Input label="Destination" name="destinationCity" value={form.destinationCity} onChange={handleChange} />
                    </div>
                  </SectionCard>

                  <SectionCard title="Schedule" icon={<Clock className="text-blue-500" size={20} />}>
                    <div className="grid grid-cols-2 gap-3">
                      <Input label="Departure" name="departureTime" type="time" value={form.departureTime} onChange={handleChange} />
                      <Input label="Arrival" name="arrivalTime" type="time" value={form.arrivalTime} onChange={handleChange} />
                    </div>
                  </SectionCard>
                </div>

                <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2">
                  {loading ? "Registering..." : "Confirm & Add Bus"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* 🔹 TABLE (Rest of UI) */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center gap-2">
            <List className="text-blue-600" size={20} />
            <h2 className="text-xl font-bold">Active Fleet</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 uppercase text-[10px] font-bold tracking-widest">
                  <th className="px-6 py-4">Bus / Number</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Route</th>
                  <th className="px-6 py-4">Timing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {buses.map((bus) => (
                  <tr key={bus._id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{bus.busName}</div>
                      <div className="text-xs text-slate-400">{bus.busNumber}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase">
                        {bus.busType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      {bus.route?.sourceCity} → {bus.route?.destinationCity}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {bus.schedule?.departureTime} - {bus.schedule?.arrivalTime}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// Sub-components remains mostly same, styling slightly adjusted for modal
const SectionCard = ({ title, icon, children }) => (
  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
    <div className="flex items-center gap-2 mb-4 font-bold text-sm text-slate-600">
      {icon} {title}
    </div>
    {children}
  </div>
);

const Input = ({ label, ...props }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{label}</label>
    <input {...props} className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition" />
  </div>
);

export default BusAdmin;