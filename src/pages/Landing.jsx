import React from "react";
import Hero from "@/components/layout/section/Hero";
import Navbar from "@/components/layout/Navbar";
import Feature from "@/components/layout/section/Feature";
import About from "@/components/layout/section/About";
import Footer from "@/components/layout/Footer";
import FAQ from "@/components/layout/section/FAQ";

const Landing = () => {
  return (
    <div className="min-h-screen w-full relative">
      <div className="max-w-6xl mx-auto px-4">
        <Navbar />
        <Hero />
        <Feature />
        <About />
        <FAQ />
        <Footer />
      </div>
    </div>
  );
};

export default Landing;
