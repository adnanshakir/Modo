import React from "react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-4 md:px-12 py-4 md:py-6">
      <div>
        <Logo />
      </div>

      <div className="hidden md:flex gap-6 items-center text-base font-medium">
        <a href="#about" className="hover:underline">
          About
        </a>
        <a href="#features" className="hover:underline">
          Features
        </a>
        <a href="#pricing" className="hover:underline">
          Pricing
        </a>
        <Button asChild>
          <Link to="/app">Sign In</Link>
        </Button>
      </div>
    </div>
  );
};

export default Navbar;
