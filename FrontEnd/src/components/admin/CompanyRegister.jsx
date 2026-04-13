import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CompanyRegister() {
  const [form, setForm] = useState({
    companyName: "",
    email: "",
    phone: "",
    address: "",
    password: "",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/company/register",
        form
      );

      alert("Company Registered Successfully 🚀");

      // optional: store token
      localStorage.setItem("admin", JSON.stringify(res.data.company));

      navigate("/admin/login");
    } catch (err) {
      setMsg(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Company Register
        </h2>

        <input
          name="companyName"
          placeholder="Company Name"
          onChange={handleChange}
          className="w-full border p-3 mb-3 rounded-lg"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full border p-3 mb-3 rounded-lg"
          required
        />

        <input
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
          className="w-full border p-3 mb-3 rounded-lg"
          required
        />

        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
          className="w-full border p-3 mb-3 rounded-lg"
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded-lg"
          required
        />

        <button
          disabled={loading}
          className={`w-full p-3 rounded-lg text-white font-bold ${
            loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Registering..." : "Register Company"}
        </button>

        {msg && <p className="text-red-500 mt-3 text-center">{msg}</p>}

        <p className="text-sm text-center mt-4">
          Already registered?{" "}
          <span
            onClick={() => navigate("/admin/login")}
            className="text-blue-600 cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}

export default CompanyRegister;