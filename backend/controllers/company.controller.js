import { Company } from "../models/company.model.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";
import { getAccessToken } from "../utils/accessToken.js"
import axios from "axios";
import sendMeetingInfo from "../utils/sendMeetingInfo.js";

export const registerCompany = async (req, res) => {
    try {
        const { companyName } = req.body;
        if (!companyName) {
            return res.status(400).json({
                message: "Company name is required.",
                success: false
            });
        }
        let company = await Company.findOne({ name: companyName });
        if (company) {
            return res.status(400).json({
                message: "You can't register same company.",
                success: false
            })
        };
        company = await Company.create({
            name: companyName,
            userId: req.id
        });

        return res.status(201).json({
            message: "Company registered successfully.",
            company,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
export const getCompany = async (req, res) => {
    try {
        const userId = req.id; // logged in user id
        const companies = await Company.find({ userId });
        if (!companies) {
            return res.status(404).json({
                message: "Companies not found.",
                success: false
            })
        }
        return res.status(200).json({
            companies,
            success:true
        })
    } catch (error) {
        console.log(error);
    }
}
// get company by id
export const getCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findById(companyId);
        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }
        return res.status(200).json({
            company,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
export const updateCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body;
 
        const file = req.file;
        // idhar cloudinary ayega
        const fileUri = getDataUri(file);
        const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
        const logo = cloudResponse.secure_url;
    
        const updateData = { name, description, website, location, logo};

        const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }
        return res.status(200).json({
            message:"Company information updated.",
            success:true
        })

    } catch (error) {
        console.log(error);
    }
}

export const deleteCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id;

        const company = await Company.findByIdAndDelete(companyId);

        if(!company) {
            return res.status(400).json({
                message: "Unable to delete Company.",
                succees: false
            })
        }

        return res.status(200).json({
            message: "Company deleted.",
            success: true
        })

    } catch (error) {
        console.log(error);
    }
}

export const scheduleMeeting = async (req, res) => {
    try {
        const token = await getAccessToken();

        const { topic, agenda, start_time, duration, jobId } = req.body;
        
        const meetingData = {
            topic: topic || 'Interview',
            agenda: agenda || "Meeting",
            type: 2, // Scheduled meeting
            start_time: start_time || new Date().toISOString,
            duration: duration || 60,
            timezone: 'Asia/Kolkata',
            pre_schedule: true,
            settings: {
                join_before_host: true,
                // waiting_room: true
            }
        };

        // host key: 477885

        const response = await axios.post('https://api.zoom.us/v2/users/me/meetings', meetingData, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
        

        await sendMeetingInfo(jobId,await response.data.id, response.data.password);

        console.log(response.data);
        res.status(200).json(response.data);

    } catch (error) {
        console.log(error);
        res.json({
            succees: false,
            message: "error occured!!!!"
        })
        
    }

}