import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Label } from "../ui/label";
import { Input } from "../ui/InputUI";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import axios from "axios";
import { toast } from "sonner";
import Navbar from "../shared/Navbar";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ScheduleMeeting = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [meeting, setMeeting] = useState({
    topic: "",
    agenda: "",
    start_time_date: "",
    duration: "",
    jobId: "",
  });

  const {user} = useSelector((store) => store.auth)
  console.log(user._id);
  
  const { allAdminJobs, setAllAdminJobs } = useSelector((store) => store.job);
  // const { jobs } = useSelector(store => store.job);

  console.log(allAdminJobs);

  const changeEventHandler = (e) => {
    console.log(e.target.value);
    console.log(meeting);
    setMeeting({ ...meeting, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      const res = await axios.post(
        `${COMPANY_API_END_POINT}/schedule-meeting`, [user._id,
        meeting],
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (res.status == 200) {
        toast.success("Meeting scheduled successfully!");
        console.log(res);
      }
      console.log(meeting);
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Failed to schedule meeting"
      );
    } finally {
      setLoading(false);
    }
  };

  // console.log("Schedule meeting called");

  return (
    <>
      <div className="text-white bg-black">
        <Navbar />
        <div className="mt-28 flex items-center justify-center content-center m-auto bg-gray-900 max-w-lg border rounded-lg border-transparent">
          <form className="w-full px-10 py-[0.77rem]s">
            <h1 className="mt-4 font-bold text-4xl mb-4">
              Schedule <span className="text-red-600">Meeting</span>
            </h1>

            {/* <div className="flex gap-9 my-2 items-center"> */}
            <div className="my-2">
              <Label className="text-md">Topic</Label>
              <Input
                type="text"
                value={meeting.topic}
                name="topic"
                onChange={changeEventHandler}
                className="w-full"
                placeholder="Enter Topic"
              />
            </div>
            <div className="my-2">
              <Label>Agenda</Label>
              <Input
                type="text"
                name="agenda"
                placeholder="Enter Meeting Agenda"
                value={meeting.agenda}
                onChange={changeEventHandler}
              />
            </div>

            <div className="my-2">
              <Label>Start Time & Date</Label>
              <input
                className="w-[50%] bg-zinc-800 text-white rounded-md h-10 px-2 mx-4 my-1"
                type="datetime-local"
                name="start_time_date"
                value={meeting.start_time_date}
                onChange={changeEventHandler}
              />
            </div>

            <div className="my-2">
              <Label>Duration (in minutes)</Label>
              <Input
                type="number"
                name="duration"
                placeholder="Enter Duration"
                value={meeting.duration}
                onChange={changeEventHandler}
              />
            </div>

            <div className="my-2">
              {/* <Label></Label>
          <Input
            type="number"
            name="duration"
            placeholder="Enter Duration"
            value={meeting.duration}
            onChange={changeEventHandler}
          /> */}
              <p className="my-1">Select Job</p>
              <select
                className="relative mb-5 group/btn items-center justify-start px-4 w-full text-white rounded-md h-10 font-medium shadow-input bg-zinc-800"
                onChange={changeEventHandler}
                name="jobId"
              >
                <option
                  key="0"
                  value="0"
                  className="relative mb-5 group/btn items-center justify-start px-4 w-full text-white rounded-md h-10 font-medium shadow-input bg-zinc-800 hover:bg-orange-700"
                >
                  Select Job
                </option>
                {allAdminJobs.map((item) => (
                  <option
                    key={item._id}
                    value={item._id}
                    className="relative mb-5 group/btn items-center justify-start px-4 w-full text-white rounded-md h-10 font-medium shadow-input bg-zinc-800 hover:bg-orange-700"
                  >
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="my-2 flex gap-5 align-middle justify-center">
              <Button
                onClick={() => navigate("/admin/companies")}
                variant="outline"
                className="text-gray-500 font-semibold w-[50%]"
              >
                <ArrowLeft />
                <span>Back</span>
              </Button>

              {loading ? (
                <Button className="w-full mb-5">
                  {" "}
                  <Loader2 className="h-10 animate-spin" /> Please wait{" "}
                </Button>
              ) : (
                <Button
                  type="submit"
                  onClick={submitHandler}
                  className="relative mb-5 group/btn items-center justify-start px-4 w-full text-black rounded-md h-10 font-medium shadow-input bg-orange-700 hover:bg-orange-900"
                >
                  <span className="text-neutral-300 text-lg text-center px-12">
                    Schedule Meeting
                  </span>
                </Button>
              )}
            </div>

            {/* </div> */}
          </form>
        </div>
      </div>
    </>
  );
};

export default ScheduleMeeting;
