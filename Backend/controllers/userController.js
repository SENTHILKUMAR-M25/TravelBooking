// // import User from "../models/User.js";
// // import bcrypt from "bcrypt";
// // import { generateToken } from "../utils/generateToken.js";
// // import { sendMail } from "../utils/sendMail.js";
// // import { generateUserId } from "../utils/generateUserId.js";

// // export const registerUser = async (req, res) => {
// //   try {
// //     const { name, email, phone, address, password } = req.body;

// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       return res.status(400).json({ message: "User already exists" });
// //     }

// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     const user = await User.create({
// //       userId: generateUserId(),
// //       name,
// //       email,
// //       phone,
// //       address,
// //       password: hashedPassword,
// //     });

// //     // 📧 Send Email
// //     await sendMail(
// //       email,
// //       "Registration Successful 🚍 Travel Booking",
// //       `Hi ${name},

// // Your account has been created successfully!

// // User ID: ${user.userId}
// // Email: ${email}

// // Thank you for joining our platform.`
// //     );

// //     res.status(201).json({
// //       message: "User registered successfully",
// //       user: {
// //         userId: user.userId,
// //         name: user.name,
// //         email: user.email,
// //       },
// //       token: generateToken(user._id),
// //     });
// //   } catch (error) {
// //     res.status(500).json({ message: error.message });
// //   }
// // };


// // export const loginUser = async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     const user = await User.findOne({ email });

// //     if (!user) {
// //       return res.status(400).json({ message: "User not found" });
// //     }

// //     const isMatch = await bcrypt.compare(password, user.password);

// //     if (!isMatch) {
// //       return res.status(400).json({ message: "Invalid password" });
// //     }

// //     res.json({
// //       message: "Login successful",
// //       user: {
// //         userId: user.userId,
// //         name: user.name,
// //         email: user.email,
// //       },
// //       token: generateToken(user._id),
// //     });
// //   } catch (error) {
// //     res.status(500).json({ message: error.message });
// //   }
// // };


// // export const verifyOTP = async (req, res) => {
// //   try {
// //     const { email, otp } = req.body;

// //     const user = await User.findOne({ email });

// //     if (!user) return res.status(400).json({ message: "User not found" });

// //     if (user.isVerified)
// //       return res.status(400).json({ message: "Already verified" });

// //     if (user.otp !== otp) {
// //       return res.status(400).json({ message: "Invalid OTP" });
// //     }

// //     if (user.otpExpire < Date.now()) {
// //       return res.status(400).json({ message: "OTP expired" });
// //     }

// //     user.isVerified = true;
// //     user.otp = null;
// //     user.otpExpire = null;

// //     await user.save();

// //     res.json({ message: "Account verified successfully 🎉" });
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // };



// import User from "../models/User.js";
// import bcrypt from "bcrypt";
// import { generateToken } from "../utils/generateToken.js";
// import { sendMail } from "../utils/sendMail.js";
// import { generateUserId } from "../utils/generateUserId.js";

// // ================= REGISTER =================
// export const registerUser = async (req, res) => {
//   try {
//     const { name, email, phone, address, password } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const otp = Math.floor(100000 + Math.random() * 900000);

//     await User.create({
//       userId: generateUserId(),
//       name,
//       email,
//       phone,
//       address,
//       password: hashedPassword,
//       otp,
//       otpExpire: Date.now() + 10 * 60 * 1000,
//       isVerified: false,
//     });

//     await sendMail(
//       email,
//       "Verify your account 🔐",
//       `Your OTP is: ${otp}`
//     );

//     res.status(201).json({
//       message: "OTP sent to email",
//       email,
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ================= VERIFY OTP =================
// export const verifyOTP = async (req, res) => {
//   try {
//     const { email, otp } = req.body;

//     const user = await User.findOne({ email });

//     if (!user) return res.status(400).json({ message: "User not found" });

//     if (user.otp !== Number(otp)) {
//       return res.status(400).json({ message: "Invalid OTP" });
//     }

//     if (user.otpExpire < Date.now()) {
//       return res.status(400).json({ message: "OTP expired" });
//     }

//     user.isVerified = true;
//     user.otp = null;
//     user.otpExpire = null;

//     await user.save();

//     res.json({ message: "Verified successfully" });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ================= LOGIN =================
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });

//     if (!user) return res.status(400).json({ message: "User not found" });

//     if (!user.isVerified) {
//       return res.status(400).json({ message: "Verify account first" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(400).json({ message: "Wrong password" });
//     }

//     const token = generateToken(user._id);

//     // 🔥 COOKIE
//     res.cookie("token", token, {
//       httpOnly: true,
//       sameSite: "lax",
//       secure: false,
//     });

//     res.json({
//       message: "Login successful",
//       user: {
//         userId: user.userId,
//         name: user.name,
//         email: user.email,
//       },
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // ================= GET ME =================
// export const getMe = async (req, res) => {
//   res.json({
//     role: "user",
//     data: req.user,
//   });
// };

// // ================= LOGOUT =================
// export const logoutUser = async (req, res) => {
//   res.clearCookie("token");
//   res.json({ message: "Logged out" });
// };




// import User from "../models/User.js";
// import bcrypt from "bcrypt";
// import { generateToken } from "../utils/generateToken.js";
// import { sendMail } from "../utils/sendMail.js";
// import { generateUserId } from "../utils/generateUserId.js";

// export const registerUser = async (req, res) => {
//   try {
//     const { name, email, phone, address, password } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await User.create({
//       userId: generateUserId(),
//       name,
//       email,
//       phone,
//       address,
//       password: hashedPassword,
//     });

//     // 📧 Send Email
//     await sendMail(
//       email,
//       "Registration Successful 🚍 Travel Booking",
//       `Hi ${name},

// Your account has been created successfully!

// User ID: ${user.userId}
// Email: ${email}

// Thank you for joining our platform.`
//     );

//     res.status(201).json({
//       message: "User registered successfully",
//       user: {
//         userId: user.userId,
//         name: user.name,
//         email: user.email,
//       },
//       token: generateToken(user._id),
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(400).json({ message: "User not found" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid password" });
//     }

//     res.json({
//       message: "Login successful",
//       user: {
//         userId: user.userId,
//         name: user.name,
//         email: user.email,
//       },
//       token: generateToken(user._id),
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


// export const verifyOTP = async (req, res) => {
//   try {
//     const { email, otp } = req.body;

//     const user = await User.findOne({ email });

//     if (!user) return res.status(400).json({ message: "User not found" });

//     if (user.isVerified)
//       return res.status(400).json({ message: "Already verified" });

//     if (user.otp !== otp) {
//       return res.status(400).json({ message: "Invalid OTP" });
//     }

//     if (user.otpExpire < Date.now()) {
//       return res.status(400).json({ message: "OTP expired" });
//     }

//     user.isVerified = true;
//     user.otp = null;
//     user.otpExpire = null;

//     await user.save();

//     res.json({ message: "Account verified successfully 🎉" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };



import User from "../models/User.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/generateToken.js";
import { sendMail } from "../utils/sendMail.js";
import { generateUserId } from "../utils/generateUserId.js";

// ================= REGISTER =================
// export const registerUser = async (req, res) => {
//   try {
//     const { name, email, phone, address, password } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const otp = Math.floor(100000 + Math.random() * 900000);

//     await User.create({
//       userId: generateUserId(),
//       name,
//       email,
//       phone,
//       address,
//       password: hashedPassword,
//       otp,
//       otpExpire: Date.now() + 10 * 60 * 1000,
//       isVerified: false,
//     });

//     await sendMail(
//       email,
//       "Verify your account 🔐",
//       `Your OTP is: ${otp}`
//     );

//     res.status(201).json({
//       message: "OTP sent to email",
//       email,
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


export const registerUser = async (req, res) => {
  try {
    const { name, email, phone, address, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      userId: generateUserId(),
      name,
      email,
      phone,
      address,
      password: hashedPassword,
      isVerified: true, // ✅ IMPORTANT FIX
    });

    // Optional mail
    await sendMail(
      email,
      "Welcome 🚍",
      `Hi ${name}, your account is created successfully!`
    );

    res.status(201).json({
      message: "User registered successfully",
      user,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// ================= VERIFY OTP =================
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "User not found" });

    if (user.otp !== Number(otp)) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpire < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpire = null;

    await user.save();

    res.json({ message: "Verified successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= LOGIN =================
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });

//     if (!user) return res.status(400).json({ message: "User not found" });

//     if (!user.isVerified) {
//       return res.status(400).json({ message: "Verify account first" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(400).json({ message: "Wrong password" });
//     }

//     const token = generateToken(user._id);

//     // 🔥 COOKIE
//     res.cookie("token", token, {
//       httpOnly: true,
//       sameSite: "lax",
//       secure: false,
//     });

//     res.json({
//       message: "Login successful",
//       user: {
//         userId: user.userId,
//         name: user.name,
//         email: user.email,
//       },
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = generateToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    res.json({
      message: "Login successful",
      user: {
        userId: user.userId,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET ME =================
export const getMe = async (req, res) => {
  res.json({
    role: "user",
    data: req.user,
  });
};

// ================= LOGOUT =================
export const logoutUser = async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
};