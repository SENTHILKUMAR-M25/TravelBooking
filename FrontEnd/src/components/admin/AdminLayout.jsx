import { Link, Outlet, useNavigate } from "react-router-dom";
import { Bus, Building2, LayoutDashboard } from "lucide-react";

function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // clear auth (if using context)
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* 🔹 SIDEBAR */}
      <div className="w-64 bg-slate-900 text-white p-6 flex flex-col justify-between">

        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2 mb-6">
            <LayoutDashboard /> Admin Panel
          </h1>

          <nav className="flex flex-col gap-4">

            <p className="text-xs text-slate-400 uppercase">Main</p>

            <Link to="/admin" className="hover:text-blue-400 flex gap-2 items-center">
              <LayoutDashboard size={18} /> Dashboard
            </Link>

            <Link to="/admin/buses" className="hover:text-blue-400 flex gap-2 items-center">
              <Bus size={18} /> Buses
            </Link>

            <p className="text-xs text-slate-400 uppercase mt-4">Management</p>

            <Link to="/admin/bookings" className="hover:text-blue-400 flex gap-2 items-center">
              <Building2 size={18} /> Bookings
            </Link>

            <p className="text-xs text-slate-400 uppercase mt-4">Quick</p>

            <Link to="/admin/buses" className="bg-blue-600/20 text-blue-400 px-3 py-2 rounded-lg">
              🚍 Add Bus
            </Link>

     
          </nav>
        </div>

        {/* 🔴 Logout */}
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white py-2 rounded-xl mt-6"
        >
          Logout
        </button>

      </div>

      {/* 🔹 CONTENT */}
      <div className="flex-1 p-8">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;