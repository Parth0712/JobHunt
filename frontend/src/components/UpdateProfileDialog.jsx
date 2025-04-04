import React, { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Loader2, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import { Avatar, AvatarImage } from "./ui/avatar";

const UpdateProfileDialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const [input, setInput] = useState({
    fullname: user?.fullname || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.join(", ") || "",
    resume: user?.profile?.resumeOriginalName || "",
    profilePhoto: user?.profile?.profilePhoto || "", // Existing profile photo
  });

  const [profileImage, setProfileImage] = useState(null);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput({ ...input, resume: file });
    }
  };

  const profileImageChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(file);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    formData.append("skills", input.skills);

    if (input.resume instanceof File) {
      formData.append("resume", input.resume); // ✅ Ensure only a File is sent
    }

    if (profileImage) {
      formData.append("profilePhoto", profileImage);
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${USER_API_END_POINT}/profile/update`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }

    setOpen(false);
  };

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-[500px] bg-slate-900 text-gray-300">
        <DialogHeader>
          <DialogTitle>Update Profile</DialogTitle>
          <X
            className="absolute top-2 right-3 bg-slate-900 text-white z-10 cursor-pointer"
            onClick={() => setOpen(false)}
          />
        </DialogHeader>
        <form onSubmit={submitHandler}>
          <div className="grid gap-3 py-4">
            {/* Profile Image Preview */}
            <div className="flex justify-center">
              <Avatar className="h-24 w-24 bg-white">
                <AvatarImage
                  src={
                    profileImage
                      ? URL.createObjectURL(profileImage)
                      : user?.profile?.profilePhoto
                  }
                  alt="profile"
                />
              </Avatar>
            </div>

            {/* Profile Image Upload */}
            <div className="col-span-2">
              <Label>Profile Image</Label>
              <Input
                className="text-black"
                type="file"
                accept="image/*"
                onChange={profileImageChangeHandler}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="w-full">
                  <Label>Name</Label>
                  <Input
                    className="w-full text-black"
                    name="fullname"
                    type="text"
                    value={input.fullname}
                    onChange={changeEventHandler}
                  />
                </div>
                <div className="w-full">
                  <Label>Email</Label>
                  <Input
                    className="w-full text-black"
                    name="email"
                    type="email"
                    value={input.email}
                    onChange={changeEventHandler}
                  />
                </div>
                <div className="w-full">
                  <Label>Phone Number</Label>
                  <Input
                    className="w-full text-black"
                    name="phoneNumber"
                    type="text"
                    value={input.phoneNumber}
                    onChange={changeEventHandler}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="w-full">
                  <Label>Bio</Label>
                  <Input
                    className="w-full text-black"
                    name="bio"
                    type="text"
                    value={input.bio}
                    onChange={changeEventHandler}
                  />
                </div>
                <div className="w-full">
                  <Label>Skills</Label>
                  <Input
                    className="w-full text-black"
                    name="skills"
                    type="text"
                    value={input.skills}
                    onChange={changeEventHandler}
                  />
                </div>
                <div className="w-full">
                  <Label>Resume</Label>
                  <Input
                    className="w-full text-black"
                    type="file"
                    accept="application/pdf"
                    onChange={fileChangeHandler}
                  />
                </div>
              </div>
            </div>

            <DialogFooter className="col-span-2">
              {loading ? (
                <Button className="w-full">
                  <Loader2 className=" mr-2 h-4 w-5 animate-spin" /> Please wait
                </Button>
              ) : (
                <Button
                  className="bg-orange-600 w-full hover:bg-orange-800"
                  type="submit"
                >
                  Update
                </Button>
              )}
            </DialogFooter>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDialog;
