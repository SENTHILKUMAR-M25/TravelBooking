// // import { Link } from "react-router-dom";
// // import { Bus, Users, Building2, Ticket, LayoutDashboard } from "lucide-react";

// // function Dashboard() {
// //   return (
// //     <div className="min-h-screen flex bg-slate-100">

// //       {/* 🔹 SIDEBAR */}
// //       <div className="w-64 bg-slate-900 text-white p-6 flex flex-col gap-6">
// //         <h1 className="text-2xl font-bold flex items-center gap-2">
// //           <LayoutDashboard /> Admin Panel
// //         </h1>

// //         <nav className="flex flex-col gap-4 mt-6">

// //           <Link to="/admin/dashboard" className="flex items-center gap-2 hover:text-blue-400">
// //             <LayoutDashboard size={18} /> Dashboard
// //           </Link>

// //           <Link to="/admin/buses" className="flex items-center gap-2 hover:text-blue-400">
// //             <Bus size={18} /> Manage Buses
// //           </Link>

// //           <Link to="/admin/register" className="flex items-center gap-2 hover:text-blue-400">
// //             <Building2 size={18} /> Company Register
// //           </Link>

// //           <Link to="/admin/login" className="flex items-center gap-2 hover:text-blue-400">
// //             <Users size={18} /> Admin Login
// //           </Link>

// //         </nav>
// //       </div>

// //       {/* 🔹 MAIN CONTENT */}
// //       <div className="flex-1 p-8">

// //         {/* HEADER */}
// //         <div className="flex justify-between items-center mb-8">
// //           <h2 className="text-3xl font-bold text-slate-800">
// //             Dashboard Overview
// //           </h2>

// //           <button className="bg-red-500 text-white px-4 py-2 rounded-xl">
// //             Logout
// //           </button>
// //         </div>

// //         {/* 🔹 STATS CARDS */}
// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

// //           <div className="bg-white p-6 rounded-2xl shadow">
// //             <div className="flex items-center justify-between">
// //               <h3 className="text-lg font-semibold">Total Buses</h3>
// //               <Bus className="text-blue-500" />
// //             </div>
// //             <p className="text-2xl font-bold mt-2">25</p>
// //           </div>

// //           <div className="bg-white p-6 rounded-2xl shadow">
// //             <div className="flex items-center justify-between">
// //               <h3 className="text-lg font-semibold">Bookings</h3>
// //               <Ticket className="text-green-500" />
// //             </div>
// //             <p className="text-2xl font-bold mt-2">120</p>
// //           </div>

// //           <div className="bg-white p-6 rounded-2xl shadow">
// //             <div className="flex items-center justify-between">
// //               <h3 className="text-lg font-semibold">Users</h3>
// //               <Users className="text-purple-500" />
// //             </div>
// //             <p className="text-2xl font-bold mt-2">80</p>
// //           </div>

// //         </div>

// //         {/* 🔹 QUICK ACTIONS */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

// //           <Link
// //             to="/admin/buses"
// //             className="bg-blue-600 text-white p-6 rounded-2xl shadow hover:bg-blue-700 transition"
// //           >
// //             🚍 Manage Buses
// //           </Link>

// //           <Link
// //             to="/admin/register"
// //             className="bg-green-600 text-white p-6 rounded-2xl shadow hover:bg-green-700 transition"
// //           >
// //             🏢 Register Company
// //           </Link>

// //         </div>

// //       </div>
// //     </div>
// //   );
// // }

// // export default Dashboard;



// import { Link } from "react-router-dom";
// import { Bus, Users, Building2, Ticket, LayoutDashboard } from "lucide-react";
// import { useEffect, useState } from "react";
// import axios from "axios";

// function Dashboard() {
//   const [stats, setStats] = useState({
//     totalBuses: 0,
//     totalBookings: 0,
//     totalUsers: 0,
//     totalCompanies: 0,
//   });

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/dashboard");
//       setStats(res.data);
//     } catch (err) {
//       console.error("Dashboard Error:", err);
//     }
//   };

//   return (
//     <div className="min-h-screen flex bg-slate-100">

//       {/* 🔹 MAIN CONTENT */}
//       <div className="flex-1 p-8">

//         {/* HEADER */}
//         <div className="flex justify-between items-center mb-8">
//           <h2 className="text-3xl font-bold text-slate-800">
//             Dashboard Overview
//           </h2>

//           <button className="bg-red-500 text-white px-4 py-2 rounded-xl">
//             Logout
//           </button>
//         </div>

//         {/* 🔹 STATS CARDS */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

//           {/* BUSES */}
//           <div className="bg-white p-6 rounded-2xl shadow">
//             <div className="flex items-center justify-between">
//               <h3 className="text-lg font-semibold">Total Buses</h3>
//               <Bus className="text-blue-500" />
//             </div>
//             <p className="text-2xl font-bold mt-2">
//               {stats.totalBuses}
//             </p>
//           </div>

//           {/* BOOKINGS */}
//           <div className="bg-white p-6 rounded-2xl shadow">
//             <div className="flex items-center justify-between">
//               <h3 className="text-lg font-semibold">Bookings</h3>
//               <Ticket className="text-green-500" />
//             </div>
//             <p className="text-2xl font-bold mt-2">
//               {stats.totalBookings}
//             </p>
//           </div>

//           {/* USERS */}
//           <div className="bg-white p-6 rounded-2xl shadow">
//             <div className="flex items-center justify-between">
//               <h3 className="text-lg font-semibold">Users</h3>
//               <Users className="text-purple-500" />
//             </div>
//             <p className="text-2xl font-bold mt-2">
//               {stats.totalUsers}
//             </p>
//           </div>

//           {/* COMPANIES */}
//           <div className="bg-white p-6 rounded-2xl shadow">
//             <div className="flex items-center justify-between">
//               <h3 className="text-lg font-semibold">Companies</h3>
//               <Building2 className="text-orange-500" />
//             </div>
//             <p className="text-2xl font-bold mt-2">
//               {stats.totalCompanies}
//             </p>
//           </div>

//         </div>

//         {/* 🔹 QUICK ACTIONS */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//           <Link
//             to="/admin/buses"
//             className="bg-blue-600 text-white p-6 rounded-2xl shadow hover:bg-blue-700 transition"
//           >
//             🚍 Manage Buses
//           </Link>

//           <Link
//             to="/admin/register"
//             className="bg-green-600 text-white p-6 rounded-2xl shadow hover:bg-green-700 transition"
//           >
//             🏢 Register Company
//           </Link>

//         </div>

//       </div>
//     </div>
//   );
// }

// export default Dashboard;





import { Link } from "react-router-dom";
import { Bus, Users, Building2, Ticket } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [stats, setStats] = useState({
    totalBuses: 0,
    totalBookings: 0,
    totalUsers: 0,
    totalCompanies: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dashboard");
      setStats(res.data);
    } catch (err) {
      console.error("Dashboard Error:", err);
    }
  };

  return (
    <div>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800">
          Dashboard Overview
        </h2>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <Card title="Total Buses" value={stats.totalBuses} icon={<Bus className="text-blue-500" />} />
        <Card title="Bookings" value={stats.totalBookings} icon={<Ticket className="text-green-500" />} />
        <Card title="Users" value={stats.totalUsers} icon={<Users className="text-purple-500" />} />
        <Card title="Companies" value={stats.totalCompanies} icon={<Building2 className="text-orange-500" />} />

      </div>

      {/* ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/admin/buses" className="bg-blue-600 text-white p-6 rounded-2xl">
          🚍 Manage Buses
        </Link>

        <Link to="/admin/register" className="bg-green-600 text-white p-6 rounded-2xl">
          🏢 Register Company
        </Link>
      </div>

    </div>
  );
}

const Card = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-2xl shadow">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold">{title}</h3>
      {icon}
    </div>
    <p className="text-2xl font-bold mt-2">{value}</p>
  </div>
);

export default Dashboard;