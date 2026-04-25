import React from "react";
import EyeOff from "../assets/icon/Robot_Face.svg?react";
import EyeOn from "../assets/icon/Robot_eye.svg?react";

const Logo = () => {
  return (
    <div className="relative w-64 h-64">
      <EyeOff className="absolute inset-0 w-full h-full  " />

      <EyeOn className="absolute inset-0 w-full h-full  animate-eyes" />
    </div>
  );
};

export default Logo;
