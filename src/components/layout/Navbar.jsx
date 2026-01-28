import React from "react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-12 py-6">
      <div>
        <Logo/>
      </div>
      <div className="flex gap-6 items-center text-base font-medium">
        <a href="/" className="hover:underline">
          About
        </a>
        <a href="#features" className="hover:underline">
          Features
        </a>
        <a href="/" className="hover:underline">
          Pricing
        </a>
        <a href="/">
          <Button variant="default">Sign in</Button>
        </a>
      </div>
    </div>
  );
};

export default Navbar;
