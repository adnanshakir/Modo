import React from "react";
import { Button } from "@/components/ui/button";
import PreviewLeakCard from "./PreviewLeakCard";
import PreviewCard from "./PreviewCard";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="w-full flex mx-auto">
      <section
        className="
    grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]
    gap-12
    px-6 md:px-12
    py-16 md:py-24
  "
      >
        {/* text */}
        <div className="animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            See where your money quietly disappears.
          </h1>

          <p className="mt-4 text-muted-foreground max-w-md">
            A personal expense tracker focused on awareness, not guilt.
          </p>

          <Button asChild className="mt-8">
            <Link to="/app">Start tracking</Link>
          </Button>

          <div className="pt-6 flex flex-wrap gap-4 opacity-40 text-xs tracking-tight">
            <span>No Ads</span>
            <span>No Data Selling</span>
          </div>
        </div>

        {/* preview */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative grid max-h-105 scale-[0.95]">
            {/* back card */}
            <div className="hidden sm:block absolute -left-10 top-6 opacity-40 blur-[1px]">
              <PreviewLeakCard />
            </div>

            {/* front card */}
            <PreviewCard
              className="
          hover:rotate-[0.4deg]
          hover:-translate-y-1
          transition-transform duration-300 ease-out
          will-change-transform
        "
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
