import { Job } from "../models/job.model.js";
import { User } from "../models/user.model.js";
import { sendMeetingEmail } from "./emailService.js";

const sendMeetingInfo = async (jobId, recruiter, meetingData, meetingId, password) => {
    const job = await Job.findById(jobId).populate({
        path:"applications"
    });

    const url = `https://us05web.zoom.us/j/${meetingId}`;

    let applicants = [];

    job.applications.map((item) => {
        if(item.status == "accepted") {
            applicants.push(item.applicant.toString())
        }
    })

    const user = await User.find({_id: {$in: applicants}})
    
    let emails = [recruiter];

    user.map((item) => {
        emails.push(item.email);
    })

    console.log(emails);
    

    const dateTime = meetingData.start_time.toString().split("T")
    

    emails.map((email) => {
        sendMeetingEmail(meetingData.topic, meetingData.agenda, dateTime[0], dateTime[1], meetingData.duration, password, url, email)
    })

    // console.log(meetingData.topic, meetingData.agenda, dateTime[0], dateTime[1], meetingData.duration, password, url);
    
}

export default sendMeetingInfo;