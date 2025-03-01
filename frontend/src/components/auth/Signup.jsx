import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
// import { Label } from "../ui/label";
// import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
import { Input } from "../ui/InputUI";
import { Label } from "../ui/LabelUi";

const Signup = () => {
  const BottomGradient = () => {
    return (
      <>
        <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-gray-50 to-transparent" />
        <span className="group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent via-white to-transparent" />
      </>
    );
  };

  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    role: "",
    file: "",
  });
  const { loading, user } = useSelector((store) => store.auth);
  const [passwordError, setPasswordError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (input.confirmPassword && input.password !== input.confirmPassword) {
      setPasswordError("Password do not match");
    } else {
      setPasswordError("");
    }
  }, [input.password, input.confirmPassword]);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    if (passwordError) return;

    if (!input.file) {
      toast.error("Profile photo is required");
      return;
    }

    const formData = new FormData();

    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    formData.append("file", input.file);

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);
  return (
    <div className="text-white bg-black">
      <Navbar />
      <div className="mt-28 flex items-center justify-center content-center m-auto">
        <div className=" bg-gray-900 max-w-xl border rounded-l-3xl border-transparent">
          <form
            onSubmit={submitHandler}
            className="w-full px-10 py-[0.77rem]"
          >
            {/* <h1 className="font-bold text-xl mb-5">Sign Up</h1> */}
            <div className="flex items-center justify-between gap-8">
              <RadioGroup className="flex items-center gap-4 my-5">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="role"
                    value="student"
                    checked={input.role === "student"}
                    onChange={changeEventHandler}
                    className="cursor-pointer"
                  />
                  <Label htmlFor="r1">Candidate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="role"
                    value="recruiter"
                    checked={input.role === "recruiter"}
                    onChange={changeEventHandler}
                    className="cursor-pointer"
                  />
                  <Label htmlFor="r2">Recruiter</Label>
                </div>
              </RadioGroup>
              <div>
                <Label className="ml-1">Full Name</Label>
                <Input
                  type="text"
                  value={input.fullname}
                  name="fullname"
                  onChange={changeEventHandler}
                  placeholder="John Doe"
                  className=""
                />
              </div>
            </div>

            <div className="flex gap-9 my-2 items-center">
              <div className="">
                <Label className="ml-1">Email</Label>
                <Input
                  type="email"
                  value={input.email}
                  name="email"
                  onChange={changeEventHandler}
                  placeholder="xyz@gmail.com"
                  className="w-[110%]"
                
                />
                </div>
                <div>
                <Label className="ml-1">Phone Number</Label>
                <Input
                  type="text"
                  value={input.phoneNumber}
                  name="phoneNumber"
                  onChange={changeEventHandler}
                  placeholder="9999988888"
                />
              </div>
            </div>
            
            <div className="my-2">
              <Label className="ml-1">Password</Label>
              <Input
                type="password"
                value={input.password}
                name="password"
                onChange={changeEventHandler}
                placeholder="Password"
              />
            </div>

            <div className="my-2">
              <div className="flex items-center gap-5">
              <Label className="ml-1 my-2">Confirm Password</Label>
              {passwordError && (
                <p className="text-red-500 text-sm">{passwordError}</p>
              )} 
              </div>
              <Input
                type="password"
                value={input.confirmPassword}
                name="confirmPassword"
                onChange={changeEventHandler}
                placeholder="Re-enter password"
              />
             
            </div>

            <div className="flex items-center gap-2 ">
              <Label className="ml-2 text-lg">Profile Image</Label>
              <Input
                accept="image/*"
                type="file"
                onChange={changeFileHandler}
                className="cursor-pointer w-[100%]"
              />
            </div>
            {loading ? (
              <Button className="w-full my-4">
                {" "}
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait{" "}
              </Button>
            ) : (
              <button
                type="submit"
                className="my-4 relative mb-5 group/btn items-center justify-start px-4 w-full text-gray-200 rounded-md h-10 font-medium shadow-input bg-orange-700 dark:shadow-[0px_0px_1px_1px_var(--neutral-800)]"
              >
                <span className="text-neutral-300 text-xl ">Sign Up</span>
                <BottomGradient />
              </button>
            )}
            <span className="text-lg">
              Already have an account?{" "}
              <Link to="/login" className="text-cyan-400 font-bold">
                Login
              </Link>
            </span>
          </form>
        </div>
        {/* <VortexDemo/> */}
        <div
          className="overflow-hidden"
          style={{
            backgroundImage: "url('src/assets/signup.png')",
            backgroundPosition: "100%",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            height: "500px",
          }}
        >
          <div className="flex items-center h-full w-full justify-center opacity-0">
            <div className="flex items-center flex-col justify-center border">
              <h2 className="text-white text-2xl md:text-6xl font-bold text-center ">
                Sign<span className="text-red-600">Up</span>
              </h2>
              <p className="text-white text-sm md:text-3xl max-w-xl mt-6 text-center">
                One step closer to something amazing. Create your account now!
              </p>
              <span className="mt-7 text-1xl text-center">
                Already have an account?{" "}
                <Button className="ml-2 px-4 py-2 bg-red-700 hover:bg-blue-700 transition duration-200 rounded-lg text-white shadow-[0px_2px_0px_0px_#FFFFFF40_inset]">
                  <Link to="/login" className="text-gray-100">
                    Login
                  </Link>
                </Button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
