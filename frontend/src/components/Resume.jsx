import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const Resume = () => {
    const params = useParams();
    const userId = params.id
    const { user } = useSelector((store) => store.auth);

    let base64String;

    if(!user.profile.resume) {
        const { applicants } = useSelector(store => store.application);
        applicants && applicants?.applications?.map((item) => {
            if(item?.applicant?._id == userId) {
                base64String = btoa(String.fromCharCode(...new Uint8Array(item?.applicant?.profile?.resume?.data)));
                console.log(item?.applicant?.profile?.resume?.data);
            }  
        })
    } else {
        base64String = btoa(String.fromCharCode(...new Uint8Array(user?.profile?.resume?.data)));
    }
    
    const pdfSrc = `data:application/pdf;base64,${base64String}#zoom=100`;
    
    return(
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden' }}>
            <iframe
            src={pdfSrc}
            width="100%"
            height="600px"
            title="PDF Viewer"
            style={{
                width: "100%",
                height: "100%",
                border: "none"
              }}
            />
        </div>
    )
}

export default Resume;