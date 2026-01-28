import React from "react";

const FAQ = () => {
  return (
    <section className="px-6 md:px-12 py-16 md:py-20">
      <h2 className="text-2xl md:text-3xl font-semibold">FAQ</h2>

      <div className="mt-8 md:mt-12 max-w-prose space-y-8 md:space-y-10">
        <div>
          <h4 className="font-medium">Is Modo free?</h4>
          <p className="mt-2 text-sm md:text-base text-muted-foreground text-balance leading-relaxed">
            Yes. Modo is free while I’m building and learning. If anything
            changes in the future, it’ll be communicated clearly.
          </p>
        </div>

        <div>
          <h4 className="font-medium">Do you sell my data?</h4>
          <p className="mt-2 text-sm md:text-base text-muted-foreground text-balance leading-relaxed">
            No. There are no ads, no trackers, and no data selling.
          </p>
        </div>

        <div>
          <h4 className="font-medium">How is Modo different?</h4>
          <p className="mt-2 text-sm md:text-base text-muted-foreground text-balance leading-relaxed">
            Modo focuses on awareness over control. It’s designed to help you
            notice patterns without budgets, streaks, or pressure to “optimize”
            everything.
          </p>
        </div>

        <div>
          <h4 className="font-medium">What stage is Modo in?</h4>
          <p className="mt-2 text-sm md:text-base text-muted-foreground text-balance leading-relaxed">
            Modo is an early project and still evolving. Features are added
            gradually as it’s being built and tested in public.
          </p>
        </div>

        <div>
          <h4 className="font-medium">What’s coming next?</h4>
          <p className="mt-2 text-sm md:text-base text-muted-foreground leading-relaxed">
            Backend support, authentication, and better insights added
            gradually as I learn.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
