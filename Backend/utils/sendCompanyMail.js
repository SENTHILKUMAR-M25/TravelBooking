import nodemailer from "nodemailer";

export const sendCompanyMail = async (email, companyName, companyId) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "Company Registration Successful 🚀",
    text: `
Hello ${companyName},

Your company has been successfully registered.

Company ID: ${companyId}

You can now login and add buses.

Thank you,
Travel Booking Team
    `,
  });
};