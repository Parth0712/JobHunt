import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phoneNumber: {
        type: Number,
        required: true
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['student', 'recruiter'],
        required: true
    },
    isVerified: { type: Boolean, default: false }, // Email verification flag
    otp: { type: String },  // Stores OTP
    otpExpiry: { type: Date },
    profile: {
        bio: { type: String },
        skills: [{ type: String }],
        resume: { type: Buffer },
        resumeOriginalName: { type: String },
        company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
        profilePhoto: {
            type: String,
            default: ""
        }
    },
}, { timestamps: true });
export const User = mongoose.model('User', userSchema);