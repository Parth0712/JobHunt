import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const Resume = () => {
  const params = useParams();
  const userId = params.id;
  const { user } = useSelector((store) => store.auth);

  let base64String = null;

  if (user.profile.resume) {
    base64String = btoa(
      String.fromCharCode(...new Uint8Array(user.profile.resume.data))
    );
  }

  const pdfSrc = user?.profile?.resume
  ? `http://localhost:8000/api/v1/user/resume/${userId}` // ✅ Fetch from API
  : null;


  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", overflow: "hidden" }}>
      {pdfSrc ? (
        <iframe src={pdfSrc} width="100%" height="100%" title="Resume PDF" style={{ border: "none" }} />
      ) : (
        <p style={{ color: "white", textAlign: "center", marginTop: "20px" }}>No Resume Available</p>
      )}
    </div>
  );
};

export default Resume;
