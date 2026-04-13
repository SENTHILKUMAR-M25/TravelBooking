import { Link, useNavigate } from "react-router-dom";
import { User, LogOut, LogIn } from "lucide-react";
import { useAuth } from "../AuthContext.jsx";
import { useState } from "react";

function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setOpen(false);
    navigate("/");
  };

  return (
    <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center">

      {/* LOGO */}
      <Link to="/" className="text-xl font-bold text-blue-600">
        🚍 Travel Booking
      </Link>

      {/* NAV LINKS */}
      <div className="flex items-center gap-6">

       

        {/* USER ICON */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition"
          >
            {/* 🔥 ICON SWITCH */}
            {user ? <LogOut /> : <User />}
          </button>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 mt-3 w-44 bg-white shadow-lg rounded-xl p-3 flex flex-col gap-2 z-50">

              {user ? (
                <>
                  <p className="text-sm font-semibold text-slate-700 px-2">
                    {user.name}
                  </p>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-500 hover:bg-red-50 px-2 py-2 rounded"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 hover:bg-slate-100 px-2 py-2 rounded"
                  >
                    <LogIn size={16} /> Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 hover:bg-slate-100 px-2 py-2 rounded"
                  >
                    📝 Register
                  </Link>
                </>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;