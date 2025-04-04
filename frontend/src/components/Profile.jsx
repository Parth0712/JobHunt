import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Contact, Mail, Pen } from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";
import { useNavigate } from "react-router-dom"; // ✅ Add this line

const isResume = true;

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  return (
    <div className="bg-black">
      <Navbar />
      <div className="max-w-4xl mt-28 mx-auto border border-gray-200 rounded-2xl p-8">
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-30 w-24 bg-white">
              <AvatarImage src={user?.profile?.profilePhoto} alt="profile" />
            </Avatar>
            <div>
              <h1 className="font-medium text-xl text-gray-100">
                {user?.fullname}
              </h1>
              <p className="text-gray-400">{user?.profile?.bio}</p>
            </div>
          </div>
          <Button
            onClick={() => setOpen(true)}
            className="text-right"
            variant="outline"
          >
            <Pen />
          </Button>
        </div>
        <div className="my-5 text-gray-400">
          <div className="flex items-center gap-3 my-2 ">
            <Mail />
            <span>{user?.email}</span>
          </div>
          <div className="flex items-center gap-3 my-2">
            <Contact />
            <span>{user?.phoneNumber}</span>
          </div>
        </div>
        <div className="my-5 ">
          <h1 className="text-gray-200">Skills</h1>
          <div className="flex items-center gap-1">
            {user?.profile?.skills.length !== 0 ? (
              user?.profile?.skills.map((item, index) => (
                <Badge key={index}>{item}</Badge>
              ))
            ) : (
              <span className="text-gray-200">NA</span>
            )}
          </div>
        </div>
        {/* Resume Section */}
        <div className="grid w-full max-w-sm items-center gap-1.5 text-gray-200">
          <Label className="text-md font-bold">Resume</Label>
          {user?.profile?.resume ? (
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={`http://localhost:8000/api/v1/user/resume/${user?._id}`} // ✅ Fetch from API
              className="text-blue-500 w-full hover:underline cursor-pointer"
            >
              {user?.profile?.resumeOriginalName || "View Resume"}
            </a>
          ) : (
            <span>NA</span>
          )}
        </div>

        <div className="mt-4">
          <Button
            onClick={() => navigate("/analyze")} // ✅ Navigates to /analyze
            className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded"
          >
            Analyzer
          </Button>
        </div>
      </div>
      <div className="max-w-5xl mt-6 w-[220%] mx-auto rounded-2xl p-8">
        <h1 className="font-bold text-4xl my-5 text-gray-200 text-center">
          Applied Jobs
        </h1>
        <AppliedJobTable />
      </div>
      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
