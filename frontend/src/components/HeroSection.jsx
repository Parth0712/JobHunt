import React, { useState } from "react";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BackgroundBeams } from "./ui/BackgroundBeams";
import CategoryCarousel from "./CategoryCarousel";
import { Search } from "lucide-react";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    console.log("clicked");
    navigate("/browse");
  };

  return (
    <>
    <div className="h-24 bg-neutral-950 w-full">
    </div>
      <div className="h-[30rem] w-full bg-neutral-950 relative flex flex-col items-center justify-center antialiased">
        <div className="z-30 max-w-4xl mx-auto p-4">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 1.5 }}>
          <h1 className="relative pt-24 z-10 text-lg md:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 text-center font-sans font-bold mb-3">
            Search, Apply & <br /> Get Your{" "}
            <span className="text-[#EB5A3C]">Dream Jobs</span>
          </h1>
          <p></p>
          <p className="text-neutral-500 max-w-xl mx-auto my-4 text-[13px] text-center relative z-10">
            Find the perfect job that matches your skills and ambitions. At
            JobHunt, we connect talented individuals with top companies, making
            job searching easier, faster, and more efficient. Start your journey
            with us today and land your dream job effortlessly!
          </p>
          <CategoryCarousel/>
          <div className="flex w-full items-center mx-auto mt-10">
            <input
              type="text"
              placeholder="Find your dream jobs"
              onChange={(e) => setQuery(e.target.value)}
              className="border rounded-sm border-neutral-800 focus:ring-2 focus:ring-teal-500  w-full relative z-10 pl-3 p-1 text-white bg-neutral-950 placeholder:text-neutral-700"
            />
            <Button
              onClick={searchJobHandler}
              className="z-50 ml-2 cursor-pointer relative inline-flex h-9 overflow-hidden p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 rounded-sm focus:ring-offset-slate-50"
            >
              <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
              <span className="rounded-sm inline-flex h-full w-full cursor-pointer items-center justify-center  bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                <Search className="h-5 cursor-pointer w-5" />
                {/* Search */}
              </span>
            </Button>
          </div>
          </motion.div>
        </div>
        <BackgroundBeams />
      </div>

      {/* <div className="text-center">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}>
          
          <div className="flex flex-col gap-5 my-10">
            <span className=" mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#DF9755] font-medium">
              No. 1 Job Portal Website
            </span>
            <h1 className="text-5xl font-bold">
              Search, Apply & <br /> Get Your{" "}
              <span className="text-[#EB5A3C]">Dream Jobs</span>
            </h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
              aspernatur temporibus nihil tempora dolor!
            </p>
            <div className="flex w-[40%] shadow-md border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto">
              <input
                type="text"
                placeholder="Find your dream jobs"
                onChange={(e) => setQuery(e.target.value)}
                className="outline-none border-none w-full"
              />
              <Button
                onClick={searchJobHandler}
                className="rounded-r-full bg-[#DF9755]"
              >
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div> */}
    </>
  );
};

export default HeroSection;
