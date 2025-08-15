import Logo from "@/components/Logo";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-r from-black to-emerald-700 gap-4">
      <Logo />
      {children}
    </div>
  );
};

export default layout;
