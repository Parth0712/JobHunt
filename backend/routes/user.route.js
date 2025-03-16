import express from "express";
import { 
    register, 
    verifyOTP, 
    login, 
    forgotPassword, 
    resetPassword, 
    logout, 
    updateProfile,
    getResume
    
} from "../controllers/user.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { upload } from "../middlewares/mutler.js";


const router = express.Router();

// 🔹 **Authentication Routes**
router.post("/register", upload, register); // Register with OTP
router.post("/verify-otp", verifyOTP); // Verify email OTP
router.post("/login", login); // Login
router.get("/logout", logout); // Logout

// 🔹 **Forgot Password Routes**
router.post("/forgot-password", forgotPassword); // Send OTP for password reset
router.post("/reset-password", resetPassword); // Reset password using OTP

// 🔹 **Profile Update (Protected Route)**
router.post("/profile/update", isAuthenticated, upload, updateProfile);
router.get("/resume/:userId", getResume); // ✅ Fetch Resume API



export default router;
