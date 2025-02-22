import React from "react";
import Navbar from "./shared/Navbar";
import { useSelector, useDispatch } from "react-redux";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { setSaveJob } from "../redux/jobSlice";
import { toast } from "sonner";
import { motion } from "framer-motion";

const SaveLater = () => {
  const dispatch = useDispatch();
  const { savedjob } = useSelector((store) => store.job);
  // console.log(savedjob);

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  };

  const removeJob = (jobId) => {
    const updatedSavedJobs = savedjob.filter((job) => job._id !== jobId);
    dispatch(setSaveJob(updatedSavedJobs));
    toast.success("Job Removed Successfully");
  };

  return (
    <div className="bg-black">
      <Navbar />
      <div className="max-w-7xl mx-auto my-10">
        <h1 className="font-bold text-xl my-10 text-gray-100">
          Saved Jobs ({savedjob.length})
        </h1>
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-3 gap-4">
            {savedjob.map((job) => (
              <div
                key={job._id}
                className="p-5 rounded-md shadow-xl bg-transparent border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    {daysAgoFunction(job?.createdAt) === 0
                      ? "Today"
                      : `${daysAgoFunction(job?.createdAt)} days ago`}
                  </p>
                  <Button
                    variant="outline"
                    className="rounded-full"
                    size="icon"
                  >
                    <Bookmark />
                  </Button>
                </div>
                <div className="flex items-center gap-2 my-2">
                  <Button className="p-6" variant="outline" size="icon">
                    <Avatar>
                      <AvatarImage src={job?.company?.logo} />
                    </Avatar>
                  </Button>
                  <div>
                    <h1 className="font-medium text-lg text-gray-200">
                      {job?.company?.name}
                    </h1>
                    <p className="text-sm text-gray-400">India</p>
                  </div>
                </div>
                <div>
                  <h1 className="font-bold text-lg my-2 text-gray-300">{job?.title}</h1>
                  <p className="text-sm text-gray-500">{job?.description}</p>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <Badge className={"text-blue-700 font-bold"} variant="ghost">
                    {job?.position} Positions
                  </Badge>
                  <Badge className={"text-[#F83002] font-bold"} variant="ghost">
                    {job?.jobType}
                  </Badge>
                  <Badge className={"text-[#7209b7] font-bold"} variant="ghost">
                    {job?.salary}LPA
                  </Badge>
                </div>
                <div className="flex items-center gap-4 mt-4">
                  <Button className="bg-[#000000]" onClick={() => removeJob(job._id)}>
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SaveLater;
