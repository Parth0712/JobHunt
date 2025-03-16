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
      <DialogContent className="sm:max-w-[425px] bg-slate-900 text-gray-300">
        <DialogHeader>
          <DialogTitle>Update Profile</DialogTitle>
          <X className="absolute top-2 right-2 bg-gray-900 cursor-pointer" onClick={() => setOpen(false)} />
        </DialogHeader>
        <form onSubmit={submitHandler}>
          <div className="grid gap-4 py-4">
            
            {/* Profile Image Preview */}
            <div className="flex justify-center">
              <Avatar className="h-24 w-24 bg-white">
                <AvatarImage src={profileImage ? URL.createObjectURL(profileImage) : user?.profile?.profilePhoto} alt="profile" />
              </Avatar>
            </div>

            {/* Profile Image Upload */}
            <Label>Profile Image</Label>
            <Input type="file" accept="image/*" onChange={profileImageChangeHandler} />

            <Label>Name</Label>
            <Input name="fullname" type="text" value={input.fullname} onChange={changeEventHandler} />

            <Label>Email</Label>
            <Input name="email" type="email" value={input.email} onChange={changeEventHandler} />

            <Label>Phone Number</Label>
            <Input name="phoneNumber" type="text" value={input.phoneNumber} onChange={changeEventHandler} />

            <Label>Bio</Label>
            <Input name="bio" type="text" value={input.bio} onChange={changeEventHandler} />

            <Label>Skills</Label>
            <Input name="skills" type="text" value={input.skills} onChange={changeEventHandler} />

            <Label>Resume</Label>
            <Input type="file" accept="application/pdf" onChange={fileChangeHandler} />

            <DialogFooter>
              {loading ? (
                <Button disabled>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                </Button>
              ) : (
                <Button type="submit">Update</Button>
              )}
            </DialogFooter>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDialog;
