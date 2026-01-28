import React from "react";
import Socials from "../Socials";

const About = () => {
  return (
    <section className="px-6 md:px-12 py-16 md:py-24">
  <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-12 items-start">

    {/* Left statement */}
    <div className="leading-tight md:leading-[0.95]">
      <p className="text-5xl sm:text-6xl md:text-8xl font-bold text-muted-foreground/30">
        A personal problem.
      </p>
      <p className="mt-2 text-4xl sm:text-5xl md:text-7xl font-bold text-muted-foreground/25">
        Turned into a product.
      </p>
      <p className="mt-4 md:mt-6 text-sm text-muted-foreground">
        Built because I needed it myself.
      </p>
    </div>

    {/* Right content */}
    <div className="max-w-lg">
      <h2 className="text-3xl md:text-4xl font-semibold">
        Why did I build this?
      </h2>

      <p className="mt-4 text-muted-foreground leading-relaxed">
        For a long time, I didn’t have a clear idea of where my money was going.
        It wasn’t big expenses it was small, repeated choices: food orders,
        clothes, subscriptions. I rarely remembered the spends, only that my
        savings kept shrinking.
        <br /><br />
        I looked for tools to track it, but most felt stressful, over-engineered,
        or locked behind expensive paywalls which didn’t make sense when the
        problem was already money.
        <br /><br />
        So I decided to build my own. A calm, honest tracker focused on awareness,
        not guilt. That’s how <span className="font-semibold">Modo</span> started.
        <br /><br />
        This project is also how I’m learning React and backend development
        building slowly, intentionally, and in public.
      </p>

      {/* Socials */}
      <div className="mt-6 md:mt-8">
        <Socials />
      </div>
    </div>

  </div>
</section>

  );
};

export default About;
