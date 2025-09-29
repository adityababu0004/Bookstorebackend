import nodemailer from "nodemailer";
import { convert } from "html-to-text"; 

class Email {
  constructor(user) {
    this.to = user.email;
    this.firstName = user.firstName || (user.name ? user.name.split(" ")[0] : "");
    this.from = process.env.EMAIL_FROM || process.env.Email_Username;
  }

  newTransport() {
    return nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.Email_Username,
        pass: process.env.Email_Password,
      },
      logger: true,
      debug: true,
    });
  }

  async send(subject, message, email = this.to) {
    const mailOptions = {
      from: this.from,
      to: email,
      subject,
      html: message,
      text: convert(message, { wordwrap: 130 }),
    };

    try {
      await this.newTransport().sendMail(mailOptions);
      console.log("Email sent successfully");
    } catch (err) {
      console.error("Error sending email:", err);
      throw new Error("Failed to send email.");
    }
  }

  async sendWelcome() {
    const message = `
      <h1>Welcome to the BinaryV Website.</h1>
      <p>Hi ${this.firstName},</p>
      <p>Thank you for joining us! We're excited to have you.</p>
    `;
    await this.send("Welcome to the HealthTalk Family", message);
  }

  async sendPasswordReset() {
    const message = `
      <h1>Password Reset Request</h1>
      <p>Hi ${this.firstName},</p>
      <p>We received a request to reset your password. Click the link below to reset it:</p>
      <p>This link is valid for 10 minutes.</p>
    `;
    await this.send(
      "Your Password Reset Token (Valid for 10 minutes)",
      message
    );
  }

  async sendOtp(otp) {
    const message = `
      <h4>Your OTP for email verification is <b>${otp}</b></h4>
    `;
    await this.send(
      "Your OTP for email verification (Valid for 5 minutes)",
      message
    );
  }
}

// Export the class for use in other files
export default Email;
