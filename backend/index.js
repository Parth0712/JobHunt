import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import path from "path";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
import analyzeResume from "./utils/analyzeResume.js";

dotenv.config({});

const app = express();
const PORT = process.env.PORT || 8000;
const TOOL_PORT = process.env.TOOL_PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT'],
    credentials: true,
    exposedHeaders: ['set-cookie']
};

app.use(cors(corsOptions));
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader("Access-Control-Expose-Headers", "true");
    next();
});

// API routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);

// Start the main app
app.listen(PORT, () => {
    connectDB();
    console.log(`Main server running at port ${PORT}`);
});

// ============================
// 🔹 Resume Analysis Tool Setup
// ============================
const toolApp = express();
toolApp.use(cors());
toolApp.use(express.json());
toolApp.use(express.static("uploads"));

// File upload configuration
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
    },
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowedTypes = /pdf|doc|docx/;
        if (allowedTypes.test(path.extname(file.originalname).toLowerCase())) {
            return cb(null, true);
        }
        cb(new Error("Only .pdf, .doc, and .docx files are allowed!"));
    },
});

// Resume upload route
toolApp.post("/upload", upload.single("resume"), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: "No file uploaded!" });

        const analysisResult = await analyzeResume(req.file.path);
        res.json({ filePath: req.file.path, analysisResult });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// Start the resume tool server
toolApp.listen(TOOL_PORT, () => console.log(`Resume Tool running on port ${TOOL_PORT}`));
