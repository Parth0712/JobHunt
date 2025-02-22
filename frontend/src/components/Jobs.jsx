import React, { useState, useEffect } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "./ui/Sidebar";
import { motion } from "framer-motion";
import { BriefcaseBusiness, IndianRupee, MapPin, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import Job from "./Job";
import Navbar from "./shared/Navbar";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { setSearchedQuery } from "@/redux/jobSlice";
import { Avatar, AvatarImage } from "./ui/avatar";

export function Jobs() {
  const fitlerData = [
    {
      icon: <MapPin />,
      fitlerType: "Location",
      array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
    },
    {
      icon: <BriefcaseBusiness />,
      fitlerType: "Role",
      array: ["Frontend Developer", "Backend Developer", "FullStack Developer"],
    },
    {
      icon: <IndianRupee />,
      fitlerType: "Salary",
      array: ["0-40k", "42-1lakh", "1lakh to 5lakh"],
    },
  ];

  const [selectedValue, setSelectedValue] = useState("");
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const changeHandler = (value) => {
    console.log("clicked");
    setSelectedValue(value);
  };
  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue]);

  const [open, setOpen] = useState(false);
  return (
    <>
      <Navbar />
      <div
        className={cn(
          "mt-24 flex flex-col md:flex-row bg-neutral-800 w-full flex-1 max-w-8xl mx-auto overflow-hidden",
          "h-[86vh]"
        )}
      >
        <Sidebar open={open} setOpen={setOpen}>
          <SidebarBody className="justify-between gap-10 ">
            <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
              {open ? <Logo /> : <LogoIcon />}
              <div className="mt-16 flex flex-col gap-2 overflow-y-scroll no-scrollbar">
                <RadioGroup value={selectedValue} onValueChange={changeHandler}>
                  {fitlerData.map((data, index) => (
                    <div className="inline-block">
                      <h1 className="flex items-center gap-2 font-bold text-lg text-gray-400 h-5">
                        {data.icon}
                        {data.fitlerType}
                      </h1>
                      {data.array.map((item, idx) => {
                        const itemId = `id${index}-${idx}`;
                        return (
                          <div className="flex items-center space-x-2 my-2 ml-8 text-gray-300">
                            <RadioGroupItem
                              className="bg-gray-300"
                              value={item}
                              id={itemId}
                            />
                            <Label htmlFor={itemId}>{item}</Label>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>
            <div className="flex items-center h-7 flex-shrink-0 ">
              <Avatar className="cursor-pointer">
                <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
              </Avatar>
              <h4 className="font-medium ml-3 text-gray-300">
                {user?.fullname}
              </h4>
            </div>
          </SidebarBody>
        </Sidebar>
        <Dashboard />
      </div>
    </>
  );
}

export const Logo = () => {
  return (
    <Link
      href="#"
      className="font-normal flex space-x-2 items-center text-sm text-white py-1 relative z-20"
    >
      <div className="h-5 w-6 bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm flex-shrink-0" />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-medium text-white whitespace-pre"
      >
        Job <span className="text-orange-600">Hunt</span>
      </motion.span>
    </Link>
  );
};

export const LogoIcon = () => {
  return (
    <Link
      href="#"
      className="font-normal flex space-x-2 items-center text-sm text-white py-1 relative z-20"
    >
      <div className="h-5 w-6 bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm flex-shrink-0" />
    </Link>
  );
};

// Dummy dashboard component with content
const Dashboard = () => {
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const [filterJobs, setFilterJobs] = useState(allJobs);

  useEffect(() => {
    if (searchedQuery) {
      const filteredJobs = allJobs.filter((job) => {
        return (
          job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
          job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
          job.location.toLowerCase().includes(searchedQuery.toLowerCase())
        );
      });
      setFilterJobs(filteredJobs);
    } else {
      setFilterJobs(allJobs);
    }
  }, [allJobs, searchedQuery]);

  return (
    <div className="flex flex-1">
      <div className="px-4 rounded-tl-2xl border border-neutral-700 md:p-6 bg-neutral-950 flex flex-col gap-2 flex-1 w-full h-full">
        <div className="flex gap-2">
          {filterJobs.length <= 0 ? (
            <span>Job not found</span>
          ) : (
            <div className="flex-1 h-[85vh] overflow-y-scroll no-scrollbar pb-5">
              <div className="grid grid-cols-3 gap-4">
                {filterJobs.map((job) => (
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    key={job?._id}
                  >
                    <Job job={job} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
