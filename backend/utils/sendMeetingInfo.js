import { Job } from "../models/job.model.js";
import { User } from "../models/user.model.js";

const sendMeetingInfo = async (jobId, meetingId, password) => {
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
    
    let emails = [];

    user.map((item) => {
        emails.push(item.email);
    })

    console.log(emails);
    console.log(url);
    
    
    
}

export default sendMeetingInfo;