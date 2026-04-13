import nodemailer from "nodemailer";

export const sendMail = async (email, subject, message) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASS,
    },
     tls: {
    rejectUnauthorized: false
  }
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject,
    text: message,
  });
};