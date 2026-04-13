import { useEffect, useState } from "react";
import axios from "axios";

function AllBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/booking/all");
      setBookings(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="p-10 text-center">Loading bookings...</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">All Bookings</h2>

      <div className="overflow-x-auto bg-white shadow rounded-xl">
        <table className="w-full text-sm text-left">
          
          {/* HEADER */}
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Bus</th>
              <th className="p-3">Seats</th>
              <th className="p-3">Passengers</th>
              <th className="p-3">Total</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id} className="border-b hover:bg-slate-50">

                <td className="p-3">
                  <p className="font-semibold">{b.user?.name || "Guest"}</p>
                  <p className="text-xs text-slate-500">{b.user?.email}</p>
                </td>

                <td className="p-3">
                  <p className="font-semibold">{b.bus?.busName}</p>
                  <p className="text-xs text-slate-500">
                    {b.bus?.busNumber}
                  </p>
                </td>

                <td className="p-3 text-blue-600 font-bold">
                  {b.seats.map((s) => s.seatNumber).join(", ")}
                </td>

                <td className="p-3">
                  {b.passengers.map((p, i) => (
                    <div key={i} className="text-xs">
                      {p.name} ({p.age})
                    </div>
                  ))}
                </td>

                <td className="p-3 font-bold text-green-600">
                  ₹{b.totalPrice}
                </td>

                <td className="p-3 text-xs text-slate-500">
                  {new Date(b.createdAt).toLocaleString()}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default AllBookings;