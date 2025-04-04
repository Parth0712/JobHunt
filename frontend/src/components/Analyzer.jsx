import React, { useState } from "react";
import axios from "axios";
import Navbar from "./shared/Navbar"; // Ensure correct import path
import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Analyzer = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError("");
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data && response.data.analysisResult) {
        setFeedback(response.data.analysisResult.feedback || "No feedback available.");
      } else {
        setError("Invalid response from server.");
      }
    } catch (err) {
      setError("Failed to upload or analyze file.");
    } finally {
      setLoading(false);
    }
  };

  const renderFeedback = (feedback) => {
    if (!feedback) return <p className="text-gray-400 text-center">No feedback available.</p>;
    const feedbackPoints = feedback.match(/\d+\.\s.+?(?=(\d+\.|$))/gs) || [];

    return (
      <div className="mt-6 p-4 bg-gray-700 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-white mb-3">Resume Feedback</h2>
        <ul className="list-decimal pl-5 space-y-2 text-gray-300">
          {feedbackPoints.map((point, index) => (
            <li key={index} className="text-sm">
              {point.replace(/^\d+\.\s/, "")}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className="bg-black min-h-screen text-white flex flex-col">
      <Navbar />
      <div className="flex-grow flex items-center justify-center mt-20">
        <div className="max-w-3xl border border-gray-700 rounded-lg p-8 text-center bg-gray-800 shadow-lg w-full">
          
            <h1 className="text-3xl font-bold text-white">Resume Analyzer</h1>
            <div className="flex justify-end">
              <Button
                onClick={() => navigate("/profile")}
                variant="outline"
                className="text-gray-500 font-semibold relative bottom-8 right-6"
              >
                <ArrowLeft />
                <span>Back</span>
              </Button>
            
          </div>
          <p className="text-gray-400 mb-4">Upload your resume to get an in-depth analysis of your skills and job match.</p>
          
          {/* File Upload Section */}
          <div className="mt-4 grid grid-cols-[1fr_2fr] gap-4">
            <div>
              <label className="cursor-pointer bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-4 rounded-lg inline-block w-full text-center">
                <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFileChange} />
                {file ? file.name : "Choose File"}
              </label>
            </div>

            {/* Upload Button */}
            <button
              className={`py-2 rounded-lg font-medium text-lg transition ${
                loading ? "bg-gray-500 cursor-not-allowed" : "bg-orange-600 hover:bg-green-500 text-white"
              }`}
              onClick={handleUpload}
              disabled={loading}
            >
              {loading ? "Uploading..." : "Upload File"}
            </button>
          </div>

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          {/* Feedback Section */}
          {feedback && renderFeedback(feedback)}
        </div>
      </div>
    </div>
  );
};

export default Analyzer;
