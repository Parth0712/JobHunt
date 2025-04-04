import React, { useState } from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSaveJob } from "../redux/jobSlice";
import { toast } from "sonner";

const Job = ({ job }) => {
  // console.log(job);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const savedJobs = useSelector((state) => state.job.savedjob) || [];

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  };

  const handleSaveLater = () => {
    if (!savedJobs.some((savedJob) => savedJob._id === job._id)) {
      const updatedSavedJobs = [...savedJobs, job];
      // console.log(updatedSavedJobs);
      dispatch(setSaveJob(updatedSavedJobs));
      toast.success("Job Saved Successfully");
    } else {
      toast.error("Job already saved!");
    }
  };

  return (
    <div className="p-5 rounded-3xl shadow-xl bg-gradient-to-tr from-gray-800 to-gray-300">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-950">
          {daysAgoFunction(job?.createdAt) === 0
            ? "Today"
            : `${daysAgoFunction(job?.createdAt)} days ago`}
        </p>
        {savedJobs.some((savedJob) => savedJob._id === job._id) ? (
          <Button
            variant=""
            onClick={handleSaveLater}
            className="bg-black rounded-full "
            size="icon"
          >
            <Bookmark />
          </Button>
        ) : (
          <Button
            variant="outline"
            onClick={handleSaveLater}
            className="rounded-full "
            size="icon"
          >
            <Bookmark />
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2 my-2">
        <Button className="p-6" variant="outline" size="icon">
          <Avatar>
            <AvatarImage src={job?.company?.logo} />
          </Avatar>
        </Button>
        <div>
          <h1 className="font-medium text-2xl text-gray-900">
            {job?.company?.name}
          </h1>
          <p className="text-sm text-gray-900">India</p>
        </div>
      </div>

      <div>
        <h1 className="font-bold text-xl mt-5 text-slate-950 truncate">{job?.title}</h1>
        <p className="text-md font-bold text-slate-900 truncate">
          {job?.requirements}
        </p>
        <p className="text-sm text-gray-900 my-2 truncate">
          {job?.description}
        </p>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <Badge className={"text-[#EB5A3C]  font-bold"} variant="ghost">
          {job?.position} Positions
        </Badge>
        <Badge className={"text-[#DF9755] font-bold"} variant="ghost">
          {job?.jobType}
        </Badge>
        <Badge className={"text-indigo-900 font-bold"} variant="ghost">
          {job?.salary}LPA
        </Badge>
      </div>
      <div className="flex items-center gap-4 mt-4">
        <Button
          className="bg-orange-600 text-gray-100"
          onClick={() => navigate(`/description/${job?._id}`)}
        >
          Details
        </Button>
        {savedJobs.some((savedJob) => savedJob._id === job._id) ? (
          <Button className="bg-gray-800">Saved</Button>
        ) : (
          <Button className="bg-indigo-700" onClick={handleSaveLater}>
            Save For Later
          </Button>
        )}
      </div>
    </div>
  );
};

export default Job;
