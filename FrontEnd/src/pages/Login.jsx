// import { useState } from "react";
// import axios from "axios";
// import { Mail, Lock, LogIn, ChevronRight } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/auth/login",
//         form
//       );

//       // Store token safely
//       localStorage.setItem("token", res.data.token);
      
//       alert("Welcome back! 🚀");
//       console.log(res.data);
//       navigate("/"); 
//       // Redirect logic would typically go here (e.g., useNavigate from react-router-dom)
//     } catch (err) {
//       alert(err.response?.data?.message || "Login Failed. Check your credentials.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
//       <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-slate-100">
        
//         {/* Header */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl mb-4">
//             <LogIn size={32} />
//           </div>
//           <h2 className="text-3xl font-bold text-slate-900">Sign In</h2>
//           <p className="text-slate-500 mt-2">Access your travel itineraries.</p>
//         </div>

//         <form onSubmit={handleLogin} className="space-y-5">
//           {/* Email Field */}
//           <div className="relative">
//             <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
//             <input
//               name="email"
//               type="email"
//               placeholder="Email Address"
//               onChange={handleChange}
//               className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
//               required
//             />
//           </div>

//           {/* Password Field */}
//           <div className="relative">
//             <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
//             <input
//               name="password"
//               type="password"
//               placeholder="Password"
//               onChange={handleChange}
//               className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
//               required
//             />
//           </div>

//           {/* Forgot Password Link */}
//           <div className="flex justify-end">
//             <button type="button" className="text-sm font-medium text-blue-600 hover:text-blue-700">
//               Forgot password?
//             </button>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-4 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition duration-300 ${
//               loading 
//                 ? "bg-slate-400 cursor-not-allowed" 
//                 : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98]"
//             }`}
//           >
//             {loading ? "Authenticating..." : "Sign In"}
//             {!loading && <ChevronRight size={18} />}
//           </button>
//         </form>

//         {/* Footer */}
//         <p className="text-center text-slate-500 mt-8 text-sm">
//           New to Vayu?{" "}
//           <a href="/register" className="text-blue-600 font-semibold hover:underline">
//             Create an account
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;




import { useState } from "react";
import axios from "axios";
import { Mail, Lock, LogIn, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      return alert("Please fill all fields");
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form,
        {
          withCredentials: true,
        }
      );

      console.log("LOGIN RESPONSE:", res.data);

      alert(res.data.message || "Login successful 🚀");

      navigate("/");

    } catch (err) {
      console.log("LOGIN ERROR:", err.response?.data);

      alert(
        err.response?.data?.message ||
          "Login failed. Please check email/password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
            <LogIn size={32} />
          </div>
          <h2 className="text-3xl font-bold mt-4">Sign In</h2>
          <p className="text-slate-500">Access your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <div className="flex items-center border rounded-xl px-3 bg-slate-50">
            <Mail className="text-slate-400" size={18} />
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 bg-transparent outline-none"
            />
          </div>

          {/* Password */}
          <div className="flex items-center border rounded-xl px-3 bg-slate-50">
            <Lock className="text-slate-400" size={18} />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-3 bg-transparent outline-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            {loading ? "Logging in..." : "Login"}
            {!loading && <ChevronRight size={18} />}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;