import { Company } from "../models/company.model.js";
import { User } from "../models/user.model.js";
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
        let profilePhotoUrl, resumeUrl, logoUrl;

        // Checking if files are present
        if (req.files) {
            if (req.files.profilePhoto) {
                const profilePhotoUri = getDataUri(req.files.profilePhoto[0]);
                const profilePhotoUpload = await cloudinary.uploader.upload(profilePhotoUri.content);
                profilePhotoUrl = profilePhotoUpload.secure_url;
            }

            if (req.files.resume) {
                const resumeUri = getDataUri(req.files.resume[0]);
                const resumeUpload = await cloudinary.uploader.upload(resumeUri.content);
                resumeUrl = resumeUpload.secure_url;
            }

            if (req.files.logo) {
                const logoUri = getDataUri(req.files.logo[0]);
                const logoUpload = await cloudinary.uploader.upload(logoUri.content);
                logoUrl = logoUpload.secure_url;
            }
        }

        const updateData = { name, description, website, location };
        if (profilePhotoUrl) updateData.profilePhoto = profilePhotoUrl;
        if (resumeUrl) updateData.resume = resumeUrl;
        if (logoUrl) updateData.logo = logoUrl;

        const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            });
        }

        return res.status(200).json({
            message: "Company information updated successfully.",
            success: true,
            company
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
};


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

        const userId = req._id;
        console.log("userId : ", req._id);

        console.log(req.body);
        
        

        const { topic, agenda, start_time_date, duration, jobId } = req.body[1];

        console.log(req.body[0]);
        
        
        const meetingData = {
            topic: topic || 'Interview',
            agenda: agenda || "Meeting",
            type: 2, // Scheduled meeting
            start_time: start_time_date || new Date().toISOString,
            duration: duration || 60,
            timezone: 'Asia/Kolkata',
            pre_schedule: true,
            settings: {
                join_before_host: true,
                // waiting_room: true
            }
        };

        const recruiter = await User.findById(req.body[0]);

        console.log(recruiter.email);
        

        // console.log(meetingData);
        
        

        // host key: 477885

        const response = await axios.post('https://api.zoom.us/v2/users/me/meetings', meetingData, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
        

        await sendMeetingInfo(jobId, recruiter.email, meetingData ,await response.data.id, response.data.password);

        // console.log(response.data);
        res.status(200).json(response.data);

    } catch (error) {
        console.log(error);
        res.json({
            succees: false,
            message: "error occured!!!!"
        })
        
    }

}