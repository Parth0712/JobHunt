import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,  // Your email (Check if it's set correctly)
        pass: process.env.EMAIL_PASS   // Use the App Password
    }
});

// Function to send OTP emails
export const sendOTPEmail = async (email, otp) => {
    try {
        await transporter.sendMail({
            from: `"JobHunt" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Verify Your Email - JobHunt",
            text: `Your OTP for email verification is: ${otp}. It will expire in 10 minutes.`,
        });
        console.log("OTP email sent successfully!");
    } catch (error) {
        console.error("Error sending OTP email:", error);
    }
};
