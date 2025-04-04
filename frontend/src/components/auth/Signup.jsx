import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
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
import { RadioGroup } from "../ui/radio-group";

const Signup = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    role: "",
    file: "",
  });

  const [showOtpField, setShowOtpField] = useState(false);
  const [otp, setOtp] = useState("");
  const { loading, user } = useSelector((store) => store.auth);
  const [passwordError, setPasswordError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (input.confirmPassword && input.password !== input.confirmPassword) {
      setPasswordError("Passwords do not match");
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

  // 🔹 **Signup API Call**
  const submitSignup = async (e) => {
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
    formData.append("profilePhoto", input.file);

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setShowOtpField(true);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  // 🔹 **OTP Verification API Call**
  const verifyOTP = async () => {
    try {
      const res = await axios.post(`${USER_API_END_POINT}/verify-otp`, {
        email: input.email,
        otp,
      });

      if (res.data.success) {
        toast.success("Email Verified! Redirecting to login...");
        navigate("/login");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid OTP");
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
        <div className="bg-gray-900 max-w-xl border rounded-l-3xl border-transparent">
          {!showOtpField ? (
            <form onSubmit={submitSignup} className="w-full px-10 py-[0.77rem]">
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
                  />
                </div>
              </div>

              <div className="flex gap-9 my-2 items-center">
                <div>
                  <Label className="ml-1">Email</Label>
                  <Input
                    type="email"
                    value={input.email}
                    name="email"
                    onChange={changeEventHandler}
                    placeholder="xyz@gmail.com"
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
                <Label className="ml-1">Confirm Password</Label>
                {passwordError && (
                  <p className="text-red-500 text-sm">{passwordError}</p>
                )}
                <Input
                  type="password"
                  value={input.confirmPassword}
                  name="confirmPassword"
                  onChange={changeEventHandler}
                  placeholder="Re-enter password"
                />
              </div>

              <div className="flex items-center gap-2">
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
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                </Button>
              ) : (
                <button
                  type="submit"
                  className="w-full my-4 bg-orange-700 text-white p-2 rounded"
                >
                  Sign Up
                </button>
              )}
              <span className="text-lg text-gray-300">
                Already have an account?{" "}
                <Link to="/login" className="text-red-500">
                  Login
                </Link>
              </span>
            </form>
          ) : (
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">Verify Your Email</h2>
              <p className="mb-4">Enter the OTP sent to your email:</p>
              <Input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <Button onClick={verifyOTP} className="w-full mt-4 bg-green-600">
                Verify OTP
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Signup;
