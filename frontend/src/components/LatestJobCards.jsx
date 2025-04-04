import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Avatar, AvatarImage } from "./ui/avatar";

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="p-4 md:p-5 lg:p-6 rounded-3xl shadow-xl bg-gradient-to-tr from-gray-800 to-gray-300 cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <Button className="p-6" variant="outline" size="icon">
          <Avatar>
            <AvatarImage src={job?.company?.logo} />
          </Avatar>
        </Button>
        <h1 className="font-medium text-lg md:text-xl lg:text-2xl text-slate-900">
          {job?.company?.name}
        </h1>
      </div>
      <p className="text-sm mx-1 my-2 text-gray-950">India</p>
      <div>
        <h1 className="font-bold text-lg md:text-xl lg:text-2xl my-2 text-gray-900">{job?.title}</h1>
        <p className="text-sm text-gray-950 truncate">{job?.description}</p>
      </div>
      <div className="flex items-center gap-2 mt-4 flex-wrap">
        <Badge className={"text-[#EB5A3C] font-bold"} variant="ghost">
          {job?.position} Positions
        </Badge>
        <Badge className={"text-[#DF9755] font-bold"} variant="ghost">
          {job?.jobType}
        </Badge>
        <Badge className={"text-indigo-900 font-bold"} variant="ghost">
          {job?.salary}LPA
        </Badge>
      </div>
      <div className='flex items-center gap-4 mt-4 flex-wrap'>
        <Button className="bg-orange-600 text-gray-100" onClick={() => navigate(`/description/${job?._id}`)}>Details</Button>
      </div>
    </div>
  );
};

export default LatestJobCards;
