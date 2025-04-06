import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";
import { sendOTPEmail } from "../utils/emailService.js";

// Generate OTP
const generateOTP = () => crypto.randomInt(100000, 999999).toString();

// 🔹 **Signup with OTP Verification**
export const register = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;

        if (!fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({ message: "All fields are required.", success: false });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists.", success: false });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const otp = generateOTP();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry

        const file = req.files?.profilePhoto?.[0];
        let cloudResponse;
        if (file) {
            const fileUri = getDataUri(file);
            cloudResponse = await cloudinary.uploader.upload(fileUri.content);
        }

        const newUser = await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            otp,
            otpExpiry,
            isVerified: false,
            profile: {
                profilePhoto: file ? cloudResponse.secure_url : "",
            },
        });

        await sendOTPEmail(email, otp); // Send OTP

        return res.status(201).json({ message: "OTP sent to your email.", success: true, user: newUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

// 🔹 **Verify OTP for Signup**
export const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(400).json({ message: "User not found.", success: false });
        if (user.otp !== otp || user.otpExpiry < new Date()) {
            return res.status(400).json({ message: "Invalid or expired OTP.", success: false });
        }

        user.isVerified = true;
        user.otp = null;
        user.otpExpiry = null;
        await user.save();

        return res.status(200).json({ message: "Email verified successfully.", success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};


  

// 🔹 **Login**
export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({ message: "All fields are required.", success: false });
        }

        let user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid email or password.", success: false });
        if (!user.isVerified) return res.status(400).json({ message: "Please verify your email first.", success: false });

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) return res.status(400).json({ message: "Invalid email or password.", success: false });

        if (role !== user.role) return res.status(400).json({ message: "Incorrect role selected.", success: false });

        const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, { expiresIn: '1d' });

        return res.status(200).cookie("token", token, { maxAge: 86400000, httpOnly: true })
            .json({ message: `Welcome back, ${user.fullname}!`, success: true, user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

// 🔹 **Forgot Password - Send OTP**
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(400).json({ message: "User not found.", success: false });

        const otp = generateOTP();
        user.otp = otp;
        user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
        await user.save();

        await sendOTPEmail(email, otp); // Send OTP

        res.status(200).json({ message: "OTP sent to your email.", success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

// 🔹 **Reset Password using OTP**
export const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(400).json({ message: "User not found.", success: false });
        if (user.otp !== otp || user.otpExpiry < new Date()) {
            return res.status(400).json({ message: "Invalid or expired OTP.", success: false });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        user.otp = null;
        user.otpExpiry = null;
        await user.save();

        res.status(200).json({ message: "Password reset successful!", success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

// 🔹 **Update Profile**
export const updateProfile = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;
        const userId = req.id; // Middleware authentication
        let user = await User.findById(userId);

        if (!user) return res.status(400).json({ message: "User not found.", success: false });

        if (fullname) user.fullname = fullname;
        if (email) user.email = email;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (bio) user.profile.bio = bio;
        if (skills) user.profile.skills = Array.isArray(skills) ? skills : skills.split(",");

        // ✅ Handle Profile Photo Upload
        if (req.files?.profilePhoto) {
            const fileUri = getDataUri(req.files.profilePhoto[0]);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
                folder: "profilePhotos",
                public_id: `profile_${userId}`,
                access_mode: "public"
            });
            user.profile.profilePhoto = cloudResponse.secure_url;
        }

      // ✅ Store Resume as Buffer in MongoDB
if (req.files?.resume) {
    user.profile.resume = req.files.resume[0].buffer;  // Store binary data
    user.profile.resumeOriginalName = req.files.resume[0].originalname;
}


        await user.save();
        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        }

        return res.status(200).json({ message: "Profile updated successfully.", success: true, user });
    } catch (error) {
        console.error("Error in updateProfile:", error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

export const getResume = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        if (!user || !user.profile.resume) {
            return res.status(404).json({ message: "Resume not found" });
        }

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `inline; filename="${user.profile.resumeOriginalName}"`);

        res.send(user.profile.resume); // ✅ Send binary data
    } catch (error) {
        console.error("Error fetching resume:", error);
        res.status(500).json({ message: "Server error" });
    }
};





// 🔹 **Logout**
export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({ message: "Logged out successfully.", success: true });
    } catch (error) {
        console.error(error);
    }
};
