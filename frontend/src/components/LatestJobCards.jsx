import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { GlareCard } from "./ui/GlareCard";
import { Button } from "./ui/button";
import { Avatar, AvatarImage } from "./ui/avatar";

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();
  return (
    // <div onClick={()=> navigate(`/description/${job._id}`)} className='p-5 rounded-md shadow-md  bg-neutral-900 cursor-pointer hover:scale-110'>
    //     <div>
    //         <h1 className='font-medium text-2xl text-slate-300'>{job?.company?.name}</h1>
    //         <p className='text-sm text-gray-200'>India</p>
    //     </div>
    //     <div>
    //         <h1 className='font-bold text-lg my-2 text-gray-300'>{job?.title}</h1>
    //         <p className='text-sm text-gray-200'>{job?.description}</p>
    //     </div>
    //     <div className='flex items-center gap-2 mt-4'>
    //         <Badge className={'text-[#EB5A3C] font-bold'} variant="ghost">{job?.position} Positions</Badge>
    //         <Badge className={'text-[#DF9755] font-bold'} variant="ghost">{job?.jobType}</Badge>
    //         <Badge className={'text-[#FFB200] font-bold'} variant="ghost">{job?.salary}LPA</Badge>
    //     </div>
    // </div>
    <div onClick={() => navigate(`/description/${job._id}`)}>
      <GlareCard className="px-8 py-6">
        <div className="flex items-center gap-2 my-2">
          <Button className="p-6 " variant="outline" size="icon">
            <Avatar>
              <AvatarImage src={job?.company?.logo} />
            </Avatar>
          </Button>
          <h1 className="font-medium text-2xl text-gray-300">
            {job?.company?.name}
          </h1>
        </div>
        <div>
          <p className="text-sm text-gray-400">India</p>
          <h1 className="font-bold text-xl my-2 text-gray-300">{job?.title}</h1>
          <p className="text-md text-gray-400 pb-1">{job?.requirements}</p>
          <p className="text-sm text-gray-500">{job?.description}</p>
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
      </GlareCard>
    </div>
  );
};

export default LatestJobCards;
