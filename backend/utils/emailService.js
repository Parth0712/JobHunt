import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

// 🔹 Define `__dirname` manually for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,  
        pass: process.env.EMAIL_PASS   
    }
});

// Function to send OTP email with HTML template
export const sendOTPEmail = async (email, otp) => {
    try {
        const logoPath = path.join(__dirname, "Logo.png"); // ✅ Now this works!

        const htmlContent = `
            <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; border: 1px solid #ddd; padding: 20px; border-radius: 10px;">
                <div style="text-align: center;">
                    <img src="${logoPath}" alt="JobHunt Logo" style="max-width: 150px;">
                </div>
                <h2 style="color: #ff4500; text-align: center;">Verify Your Email</h2>
                <p style="font-size: 16px; text-align: center;">
                    Your One-Time Password (OTP) for email verification is:
                </p>
                <h1 style="text-align: center; color: #ff4500;">${otp}</h1>
                <p style="text-align: center; font-size: 14px; color: #555;">
                    This OTP is valid for 10 minutes. Please do not share it with anyone.
                </p>
                <div style="text-align: center; margin-top: 20px;">
                    <a href="https://yourwebsite.com/verify" style="background: #ff4500; color: #fff; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Verify Now</a>
                </div>
                <p style="font-size: 12px; text-align: center; color: #999; margin-top: 20px;">
                    If you didn't request this, please ignore this email.
                </p>
            </div>
        `;

        await transporter.sendMail({
            from: `"JobHunt" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Verify Your Email - JobHunt",
            html: htmlContent,
        });

        console.log("OTP email sent successfully!");
    } catch (error) {
        console.error("Error sending OTP email:", error);
    }
};

export const sendMeetingEmail = async (topic, agenda, date, time, duration, password, meetingUrl, email) => {
    try {
        const htmlContent = `
        <h1 style="color: #ff4500; text-align: center">JobHunt</h1>
    <div style="background-color: #ffffff; padding: 20px; 
    border-radius: 10px; box-shadow: 0px 0px 10px rgba(0,0,0,0.1); max-width: 600px; margin: auto;">
        <h2 style="color: #ff4500; text-align: center;">Meeting Invitation</h2>
        <p><strong>Topic:</strong> ${topic}</p>
        <p><strong>Agenda:</strong> ${agenda}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Duration:</strong> ${duration} minutes</p>
        <p><strong>Password:</strong> ${password}</p>
        <div style="text-align: center; margin-top: 20px;">
            <a href="${meetingUrl}" style="display: inline-block; 
            padding: 10px 20px; font-size: 16px; color: #ffffff; 
            background-color: #ff4500; text-decoration: none; border-radius: 5px;">
            Join Meeting
            </a>
        </div>
    </div>

        `

        await transporter.sendMail({
            from: `"JobHunt" <jobhunt918@gmail.com>`,
            to: email,
            subject: "Meeting Invitation - JobHunt",
            html: htmlContent,
        });

        console.log("Invitation email sent successfully!");
    } catch (error) {
        console.error("Error sending OTP email:", error);
    }
};

