import Socials from "@/components/layout/Socials";
import { Button } from "@/components/ui/button";
import React from "react";
import { Link } from "react-router-dom";

const Tracker = () => {
  return (
    <div className="min-h-screen flex items-center flex-col justify-center px-6">
      <div className="max-w-md text-center">
        <p className="text-sm text-muted-foreground mb-2">
          Modo is currently in development
        </p>

        <h1 className="text-3xl font-semibold">
          The tracker is coming together.
        </h1>

        <p className="mt-4 text-muted-foreground">
          The landing page is live, and the core tracking experience is being
          built behind the scenes.
        </p>

          <p className="mt-4 text-xs text-muted-foreground flex items-center gap-6 flex-col">
          Follow the build progress on GitHub or social updates as Modo evolves.
          <Socials/>
        </p>
      </div>
      <Button asChild className="mt-8 text-sm">
        <Link to="/">Go Back</Link>
      </Button>
    </div>
  );
};

export default Tracker;
