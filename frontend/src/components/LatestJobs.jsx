import React from "react";
import LatestJobCards from "./LatestJobCards";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { BackgroundBeams } from "./ui/BackgroundBeams";
import '../App.css'

// const randomJobs = [1, 2, 3, 4, 5, 6, 7, 8];

const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.job);

  return (
    <>
      <div className="h-[55rem] bg-neutral-950 pt-32">
        {/* <BackgroundBeams/> */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 0 }}
          transition={{ duration: 1.5 }}
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 0 }}
              transition={{ duration: 1.5 }}
            >
              <h1 className="text-5xl p-3 font-extrabold text-center mb-10 bg-clip-text text-[#EB5A3C]">
                Latest & Top 
                <span className="text-neutral-950 text-stroke text-stroke-2 text-stroke-black"> Job Openings</span>
              </h1>
            </motion.div>
            <div className="grid grid-cols-3 gap-4">
              {allJobs.length <= 0 ? (
                <span>No Job Available</span>
              ) : (
                allJobs
                  ?.slice(0, 6)
                  .map((job) => <LatestJobCards key={job._id} job={job} />)
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default LatestJobs;
