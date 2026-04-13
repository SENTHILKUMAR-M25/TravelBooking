// // import express from "express";
// // import dotenv from "dotenv";
// // import cors from "cors";
// // import connectDB from "./config/db.js";

// // import authRoutes from "./routes/authRoutes.js";
// // import companyRoutes from "./routes/companyRoutes.js";
// // import busRoutes from "./routes/busRoutes.js";
// // import bookingRoutes from "./routes/bookingRoutes.js";
// // import dashboardRoutes from "./routes/dashboardRoutes.js";
// // dotenv.config();
// // connectDB();

// // const app = express();

// // app.use(cors());
// // app.use(express.json());

// // app.get("/", (req, res) => {
// //   res.send("🚀 Backend API Running Successfully");
// // });

// // // ✅ ROUTES
// // app.use("/api/auth", authRoutes);
// // app.use("/api/company", companyRoutes);
// // app.use("/api/bus", busRoutes);
// // app.use("/api/booking", bookingRoutes); // ✅ FIXED
// // app.use("/api/dashboard", dashboardRoutes);
// // // 404
// // app.use((req, res) => {
// //   res.status(404).json({ message: "Route not found" });
// // });

// // const PORT = process.env.PORT || 5000;

// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on port ${PORT}`);
// // });



// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import connectDB from "./config/db.js";

// import authRoutes from "./routes/authRoutes.js";
// import companyRoutes from "./routes/companyRoutes.js";
// import busRoutes from "./routes/busRoutes.js";
// import bookingRoutes from "./routes/bookingRoutes.js";
// import dashboardRoutes from "./routes/dashboardRoutes.js";
// dotenv.config();
// connectDB();

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("🚀 Backend API Running Successfully");
// });

// // ✅ ROUTES
// app.use("/api/auth", authRoutes);
// app.use("/api/company", companyRoutes);
// app.use("/api/bus", busRoutes);
// app.use("/api/booking", bookingRoutes); // ✅ FIXED
// app.use("/api/dashboard", dashboardRoutes);
// // 404
// app.use((req, res) => {
//   res.status(404).json({ message: "Route not found" });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });



import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";
import busRoutes from "./routes/busRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();
connectDB();

const app = express();

// ✅ CORS FIX (VERY IMPORTANT)
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true,               // allow cookies
  })
);

// ✅ MIDDLEWARE
app.use(express.json());
app.use(cookieParser());

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("🚀 Backend API Running Successfully");
});

// ✅ ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/company", companyRoutes);
app.use("/api/bus", busRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/dashboard", dashboardRoutes);

// ✅ 404 HANDLER
app.use((req, res) => {
  res.status(404).json({ message: "Route not found ❌" });
});

// ✅ SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});