import React from "react";
import { Vortex } from "./ui/vortex";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export function VortexDemo() {
  return (
    <div className="w-[calc(100%-4rem)] mx-auto rounded-md h-[30rem] overflow-hidden">
      <Vortex
        backgroundColor="black"
        className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full"
      >
        <h2 className="text-white text-2xl md:text-6xl font-bold text-center">
          Sign<span className="text-red-600">Up</span>
        </h2>
        <p className="text-white text-sm md:text-3xl max-w-xl mt-6 text-center">
        One step closer to something amazing. Create your account now!
        </p>
        <span className="mt-7 text-lg">
            Already have an account?{" "}
            <Button className="ml-2 px-4 py-2 bg-red-700 hover:bg-blue-700 transition duration-200 rounded-lg text-white shadow-[0px_2px_0px_0px_#FFFFFF40_inset]">
            <Link to="/login" className="text-gray-100">
              Login
            </Link>
            </Button>
          </span>
      </Vortex>
    </div>
  );
}
