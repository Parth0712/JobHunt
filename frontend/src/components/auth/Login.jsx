import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
import { Input } from "../ui/InputUI";
import { WavyBackground } from "../ui/WavyBackground";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });

  const [forgotPassword, setForgotPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const { loading, user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  const sendOtp = async () => {
    try {
      await axios.post(`${USER_API_END_POINT}/forgot-password`, { email: input.email });
      toast.success("OTP sent to your email!");
      setOtpSent(true);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    }
  };

  const resetPassword = async () => {
    try {
      await axios.post(`${USER_API_END_POINT}/reset-password`, { email: input.email, otp, newPassword });
      toast.success("Password reset successful! Redirecting to login...");
      setForgotPassword(false);
      setOtpSent(false);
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
    <>
      <div className="bg-black text-white">
        <WavyBackground>
          <Navbar />
          <div className="flex justify-center mx-auto">
            <form
              onSubmit={submitHandler}
              className="z-50 w-[450px] border bg-black isolate aspect-video bg-black/75 shadow-lg ring-1 ring-black/5 border-gray-200 rounded-md p-4 my-10"
            >
              <h1 className="font-bold text-4xl mb-8">
                Log<span className="text-red-600">in</span>
              </h1>

              {!forgotPassword ? (
                <>
                  <div className="my-2">
                    <Label className="text-md">Email Address</Label>
                    <Input type="email" value={input.email} name="email" onChange={changeEventHandler} placeholder="xyz@gmail.com" />
                  </div>

                  <div className="my-2">
                    <Label className="text-md">Password</Label>
                    <Input type="password" value={input.password} name="password" onChange={changeEventHandler} placeholder="••••••••" />
                  </div>

                  <div className="flex items-center justify-between">
                    <RadioGroup className="flex items-center gap-4 my-5">
                      <div className="flex items-center space-x-2">
                        <input type="radio" name="role" value="student" checked={input.role === "student"} onChange={changeEventHandler} className="cursor-pointer" />
                        <Label htmlFor="r1">Candidate</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="radio" name="role" value="recruiter" checked={input.role === "recruiter"} onChange={changeEventHandler} className="cursor-pointer" />
                        <Label htmlFor="r2">Recruiter</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {loading ? (
                    <Button className="bg-zinc-900 mb-5 w-full">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                    </Button>
                  ) : (
                    <button type="submit" className="relative mb-5 group/btn items-center justify-start px-4 w-full text-black rounded-md h-10 font-medium shadow-input bg-orange-700">
                      <span className="text-neutral-300 text-xl">Login</span>
                    </button>
                  )}

                  <p className="text-sm text-blue-400 cursor-pointer mb-3" onClick={() => setForgotPassword(true)}>
                    Forgot Password?
                  </p>

                  <span className="text-lg text-gray-300">
                    Don't have an account? <Link to="/signup" className="text-red-500">Signup</Link>
                  </span>
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-white mb-4">Reset Password</h2>

                  {!otpSent ? (
                    <div>
                      <Label className="text-md">Enter your email</Label>
                      <Input type="email" value={input.email} name="email" onChange={changeEventHandler} placeholder="xyz@gmail.com" />
                      <Button onClick={sendOtp} className="mt-4 w-full bg-blue-600">
                        Send OTP
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <Label className="text-md">Enter OTP</Label>
                      <Input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />

                      <Label className="text-md mt-3">New Password</Label>
                      <Input type="password" placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />

                      <Button onClick={resetPassword} className="mt-4 w-full bg-green-600">
                        Reset Password
                      </Button>
                    </div>
                  )}

                  <p className="text-sm text-blue-400 cursor-pointer mt-3" onClick={() => setForgotPassword(false)}>
                    Back to Login
                  </p>
                </>
              )}
            </form>
          </div>
        </WavyBackground>
      </div>
    </>
  );
};

export default Login;
