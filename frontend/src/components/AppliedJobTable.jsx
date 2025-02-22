import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";
import Fireworks from "react-canvas-confetti/dist/presets/fireworks";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);
  const [showFireworks, setShowFireworks] = useState(false);

  useEffect(() => {
    if (allAppliedJobs.some((job) => job.status === "accepted")) {
      setShowFireworks(true);
    }
  }, [allAppliedJobs]);

  return (
    <div>
      {showFireworks && <Fireworks autorun={{ speed: 2, duration:2000}} />}
      <Table>
        <TableCaption>A list of your applied jobs</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="text-gray-300">Date</TableHead>
            <TableHead className="text-gray-300">Job Role</TableHead>
            <TableHead className="text-gray-300">Company</TableHead>
            <TableHead className="text-right text-gray-300">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="text-gray-400">
          {allAppliedJobs.length <= 0 ? (
            <span>You haven't applied any job yet.</span>
          ) : (
            allAppliedJobs.map((appliedJob) => (
              <TableRow key={appliedJob._id}>
                <TableCell>{appliedJob?.createdAt?.split("T")[0]}</TableCell>
                <TableCell>{appliedJob.job?.title}</TableCell>
                <TableCell>{appliedJob.job?.company?.name}</TableCell>
                <TableCell className="text-right">
                  <Badge
                    className={`${
                      appliedJob?.status === "rejected"
                        ? "bg-red-400"
                        : appliedJob.status === "pending"
                        ? "bg-gray-400"
                        : "bg-green-400"
                    }`}
                  >
                    {appliedJob.status.toUpperCase()}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;
