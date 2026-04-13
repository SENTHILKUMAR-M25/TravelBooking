// import Company from "../models/Company.js";
// import bcrypt from "bcrypt";
// import { generateCompanyId } from "../utils/generateCompanyId.js";
// import { generateToken } from "../utils/generateToken.js";
// // REGISTER COMPANY
// export const registerCompany = async (req, res) => {
//   try {
//     const { companyName, email, phone, address, password } = req.body;

//     const exists = await Company.findOne({ email });
//     if (exists) {
//       return res.status(400).json({ message: "Company already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const company = await Company.create({
//       companyId: generateCompanyId(),
//       companyName,
//       email,
//       phone,
//       address,
//       password: hashedPassword,
//       role: "admin",
//     });

//     res.status(201).json({
//       message: "Company registered successfully 🚀",
//       company,
//       token: generateToken(company._id),
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // LOGIN COMPANY
// export const loginCompany = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const company = await Company.findOne({ email });

//     if (!company) {
//       return res.status(400).json({ message: "Company not found" });
//     }

//     const isMatch = await bcrypt.compare(password, company.password);

//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid password" });
//     }

//     res.json({
//       message: "Company login successful 🚀",
//       company,
//       token: generateToken(company._id),
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };



import Company from "../models/Company.js";
import bcrypt from "bcrypt";
import { generateCompanyId } from "../utils/generateCompanyId.js";
import { generateToken } from "../utils/generateToken.js";

// REGISTER
export const registerCompany = async (req, res) => {
  try {
    const { companyName, email, phone, address, password } = req.body;

    const exists = await Company.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Company already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const company = await Company.create({
      companyId: generateCompanyId(),
      companyName,
      email,
      phone,
      address,
      password: hashed,
    });

    res.status(201).json({
      message: "Company Registered 🚀",
      company,
      token: generateToken(company._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// LOGIN
export const loginCompany = async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });
    if (!company) return res.status(400).json({ message: "Not found" });

    const match = await bcrypt.compare(password, company.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    res.json({
      message: "Login success 🚀",
      company,
      token: generateToken(company._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};