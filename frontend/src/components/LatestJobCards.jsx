import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { GlareCard } from "./ui/GlareCard";
import { Button } from "./ui/button";
import { Avatar, AvatarImage } from "./ui/avatar";
import { useSelector } from "react-redux";

const LatestJobCards = ({ job }) => {
  const savedJobs = useSelector((state) => state.job.savedjob) || [];
  const navigate = useNavigate();

  const handleSaveLater = () => {
    if (!savedJobs.some(savedJob => savedJob._id === job._id)) {
        const updatedSavedJobs = [...savedJobs, job];
        // console.log(updatedSavedJobs);
        dispatch(setSaveJob(updatedSavedJobs));
        toast.success("Job Saved Successfully");
    } else {
        toast.error("Job already saved!");
    }
};
  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="p-5 rounded-3xl shadow-xl bg-gradient-to-tr from-gray-800 to-gray-300 cursor-pointer "
    >
      <div className="flex items-center gap-3">
      <Button className="p-6 " variant="outline" size="icon">
        <Avatar>
          <AvatarImage src={job?.company?.logo} />
        </Avatar>
      </Button>
        <h1 className="font-medium text-2xl text-slate-900">
          {job?.company?.name}
        </h1>
      </div>
        <p className="text-sm mx-1 my-2 text-gray-950">India</p>
      <div>
        <h1 className="font-bold text-xl my-2 text-gray-900">{job?.title}</h1>
        <p className="text-sm text-gray-950">{job?.description}</p>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <Badge className={"text-[#EB5A3C] font-bold"} variant="ghost">
          {job?.position} Positions
        </Badge>
        <Badge className={"text-[#DF9755] font-bold"} variant="ghost">
          {job?.jobType}
        </Badge>
        <Badge className={"text-[#FFB200] font-bold"} variant="ghost">
          {job?.salary}LPA
        </Badge>
      </div>
       <div className='flex items-center gap-4 mt-4'>
                      <Button className="bg-orange-600 text-gray-100" onClick={() => navigate(`/description/${job?._id}`)}>Details</Button>
                      {
                          savedJobs.some(savedJob => savedJob._id === job._id) ? (
                              <Button className="bg-gray-800">Saved</Button>
                          ) : (
                              <Button className="bg-indigo-700" onClick={handleSaveLater} >Save For Later</Button>
                          )
                      }
                  </div>
    </div>
    // <div onClick={() => navigate(`/description/${job._id}`)}>
    //   <GlareCard className="px-8 py-6">
    //     <div className="flex items-center gap-2 my-2">
    //       <Button className="p-6 " variant="outline" size="icon">
    //         <Avatar>
    //           <AvatarImage src={job?.company?.logo} />
    //         </Avatar>
    //       </Button>
    //       <h1 className="font-medium text-2xl text-gray-300">
    //         {job?.company?.name}
    //       </h1>
    //     </div>
    //     <div>
    //       <p className="text-sm text-gray-400">India</p>
    //       <h1 className="font-bold text-xl my-2 text-gray-300">{job?.title}</h1>
    //       <p className="text-md text-gray-400 pb-1">{job?.requirements}</p>
    //       <p className="text-sm text-gray-500">{job?.description}</p>
    //     </div>
    //     <div className="flex items-center gap-2 mt-4">
    //       <Badge className={"text-[#EB5A3C] font-bold"} variant="ghost">
    //         {job?.position} Positions
    //       </Badge>
    //       <Badge className={"text-[#DF9755] font-bold"} variant="ghost">
    //         {job?.jobType}
    //       </Badge>
    //       <Badge className={"text-[#FFB200] font-bold"} variant="ghost">
    //         {job?.salary}LPA
    //       </Badge>
    //     </div>
    //   </GlareCard>
    // </div>
  );
};

export default LatestJobCards;
