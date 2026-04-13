import nodemailer from "nodemailer";

export const sendTicketMail = async (userEmail, booking, bus) => {
  try {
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

    const seatNumbers = booking.seats.map(s => s.seatNumber).join(", ");

    const passengersList = booking.passengers
      .map(p => `${p.name} (${p.age}, ${p.gender})`)
      .join("\n");

    const mailOptions = {
      from: `"Travel Booking 🚍" <${process.env.EMAIL}>`,
      to: userEmail,
      subject: "🎫 Your Ticket Confirmation",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2 style="color:#2563eb;">Booking Confirmed 🎉</h2>

          <p><strong>Bus:</strong> ${bus.busName}</p>
          <p><strong>Route:</strong> ${bus.route.sourceCity} → ${bus.route.destinationCity}</p>

          <p><strong>Seats:</strong> ${seatNumbers}</p>
          <p><strong>Total Price:</strong> ₹${booking.totalPrice}</p>

          <h4>Passengers:</h4>
          <pre>${passengersList}</pre>

          <br/>
          <p style="color:gray;">Please carry ID proof while traveling.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    console.log("📧 Ticket email sent successfully");
  } catch (error) {
    console.log("Email error:", error.message);
  }
};