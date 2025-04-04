import React, { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { FolderOpenDotIcon, Calendar , LogOut, User2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import { motion } from "framer-motion";
import Logo from "@/assets/Logo.png";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };
  return (
    <div className="bg-neutral-950 fixed top-5 inset-x-0 max-w-4xl mx-auto z-50 rounded-full overflow-hidden border border-white/[0.2] shadow-xl">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-10">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-1/5 flex ">
            {/* <h1 className="text-white text-2xl font-bold">
              Job<span className="text-[#F83002]">Portal</span>
            </h1> */}

            <img src={Logo} alt="logo" />
          </div>
        </motion.div>
        <div className="flex items-center gap-8">
          <ul className="flex font-medium items-center gap-5">
            {user && user.role === "recruiter" ? (
              <>
                <li className="text-white hover:text-neutral-400">
                  <Link to="/admin/companies">Companies</Link>
                </li>
                <li className="text-white hover:text-neutral-400">
                  <Link to="/admin/jobs">Jobs</Link>
                </li>
              </>
            ) : (
              <>
                <li className="text-white hover:text-neutral-400">
                  <Link to="/">Home</Link>
                </li>
                <li className="text-white hover:text-neutral-400">
                  <Link to="/jobs">Jobs</Link>
                </li>
                <li className=" text-white hover:text-neutral-400">
                  <Link to="/browse">Browse</Link>
                </li>
              </>
            )}
          </ul>
          {!user ? (
            <div className="flex items-center">
              <Link to="/login">
                <Button
                  variant="outline"
                  className="bg-transparent text-white rounded-full p-5"
                >
                  Login
                </Button>
              </Link>
              {/* <Link to="/signup">
                <Button className="bg-[#F83002] hover:bg-[#DF9755]">
                  Signup
                </Button>
              </Link> */}
            </div>
          ) : (

            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Avatar
                  className="cursor-pointer w-11 h-11 bg-white"
                  onMouseEnter={() => setOpen(true)}
                >
                  <AvatarImage
                    src={user?.profile?.profilePhoto}
                    alt="@shadcn"
                  />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent
                className="w-80 bg-neutral-950 text-white relative top-5"
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setTimeout(() => setOpen(false), 500)}
              >
                <div className="">
                  <div className="flex items-center gap-2 ">
                    <Avatar className="cursor-pointer bg-white">
                      <AvatarImage
                        src={user?.profile?.profilePhoto}
                        alt="@shadcn"
                      />
                    </Avatar>
                    <div>
                      <h4 className="font-medium">{user?.fullname}</h4>
                      <p className="text-sm text-muted-foreground">
                        {user?.profile?.bio}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col my-2 text-gray-300">
                    {user && user.role === "student" ? (
                      <>
                        <div className="flex w-fit items-center gap-2 cursor-pointer">
                          <User2 />
                          <Button variant="link" className="text-gray-300">
                            <Link to="/profile">View Profile</Link>
                          </Button>
                        </div>
                        <div className="flex w-fit items-center gap-2 cursor-pointer">
                          <FolderOpenDotIcon />
                          <Button variant="link" className="text-gray-300">
                            <Link to="/saveLater">Saved Jobs</Link>
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex w-fit items-center gap-2 cursor-pointer">
                          <Calendar />
                          <Button variant="link" className="text-gray-300">
                            <Link to="/admin/schedule-meeting">Schedule Meeting</Link>
                          </Button>
                        </div>
                      </>
                    )}
                    <div className="flex w-fit items-center gap-2 cursor-pointer">
                      <LogOut />
                      <Button
                        onClick={logoutHandler}
                        variant="link"
                        className="text-gray-300"
                      >
                        Logout
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
