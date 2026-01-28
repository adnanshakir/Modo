import React from "react";
import { Button } from "@/components/ui/button";
import PreviewLeakCard from "./PreviewLeakCard";
import PreviewCard from "./PreviewCard";

const Hero = () => {
  return (
    <div className="w-full flex mx-auto">
      <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 px-12 py-24">
        <div className="animate-fade-in-up">
          <h1 className="text-6xl font-bold leading-tight">
            See where your money quietly disappears.
          </h1>

          <p className="mt-4 text-muted-foreground">
            A personal expense tracker focused <br /> on awareness, not guilt.
          </p>

          <Button className="mt-8">Start tracking</Button>

          <div className="pt-8 relative flex flex-wrap gap-4 opacity-40 text-xs tracking-tight">
            <span>No Ads </span>
            <span>No Data Selling </span>
          </div>
        </div>
        {/* preview */}
        <div className="flex justify-center">
          <div className="relative grid max-h-105 scale-[0.95] ">
            <div className="absolute -left-14 top-6 opacity-40 blur-[.5px]">
              <PreviewLeakCard />
            </div>
            <PreviewCard  className="hover:rotate-[0.4deg] hover:-translate-y-1  transition-transform duration-300 ease-out will-change-transform"/>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;

{
  /*  */
}
