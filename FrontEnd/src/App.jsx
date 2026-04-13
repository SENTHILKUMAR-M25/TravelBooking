// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import Home from "./pages/Home";
// import Dashboard from "./components/admin/Dashboard";
// import CompanyLogin from "./components/admin/CompanyLogin";
// import CompanyRegister from "./components/admin/CompanyRegister";
// import BusAdmin from "./components/admin/BusAdmin";
// import UserBooking from "./components/User/UserBooking";
// import BusList from "./components/BusList";
// import SeatSelection from "./components/SeatSelection";
// import ConfirmBooking from "./components/ConfirmBooking";
// import Ticket from "./components/Ticket";
// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/buses" element={<BusList />} />
//         <Route path="/seat/:id" element={<SeatSelection />} />
//         <Route path="/confirm" element={<ConfirmBooking />} />
//         <Route path="/ticket" element={<Ticket />} />        <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/admin" element={<Dashboard />} />
//         <Route path="/admin/login" element={<CompanyLogin />} />
//         <Route path="/admin/register" element={<CompanyRegister />} />
//         <Route path="/admin/buses" element={<BusAdmin />} />
//         <Route path="/booking/:id" element={<UserBooking />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./components/admin/Dashboard";
import BusAdmin from "./components/admin/BusAdmin";
import CompanyLogin from "./components/admin/CompanyLogin";
import CompanyRegister from "./components/admin/CompanyRegister";

import Home from "./pages/Home";
import BusList from "./components/BusList";
import SeatSelection from "./components/SeatSelection";
import ConfirmBooking from "./components/ConfirmBooking";
import Ticket from "./components/Ticket";
import Register from "./pages/Register";
import Login from "./pages/Login";
import UserBooking from "./components/User/UserBooking";
import Navbar from "./components/Navbar";
import AllBookings from "./components/admin/Bookings";

function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>

        {/* USER SIDE */}
        <Route path="/" element={<Home />} />
        <Route path="/buses" element={<BusList />} />
        <Route path="/seat/:id" element={<SeatSelection />} />
        <Route path="/confirm" element={<ConfirmBooking />} />
        <Route path="/ticket" element={<Ticket />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/booking/:id" element={<UserBooking />} />

        {/* ADMIN WITH SIDEBAR */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="bookings" element={<AllBookings />} />
          <Route path="buses" element={<BusAdmin />} />
          <Route path="login" element={<CompanyLogin />} />
          <Route path="register" element={<CompanyRegister />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;