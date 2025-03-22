import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { deleteCompanyById, getCompany, getCompanyById, registerCompany, updateCompany, scheduleMeeting } from "../controllers/company.controller.js";
import { upload } from "../middlewares/mutler.js";

const router = express.Router();

router.route("/register").post(isAuthenticated,registerCompany);
router.route("/get").get(isAuthenticated,getCompany);
router.route("/get/:id").get(isAuthenticated,getCompanyById);
router.route("/update/:id").post(isAuthenticated,upload, updateCompany);
router.route("/delete/:id").get(isAuthenticated, deleteCompanyById);
router.route("/schedule-meeting").post(scheduleMeeting);

export default router;

