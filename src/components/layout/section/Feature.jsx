import React from "react";
import FeatureCard from "./FeatureCard";
import { Eye, ShieldCheck, Globe, Laugh } from "lucide-react";

const Feature = () => {
  return (
    <div
      id="features"
      className="bg-background text-foreground font-sans antialiased"
    >
      <section
        className="
    mx-auto
    px-6 md:px-12
    py-16 md:py-24
    max-w-4xl
  "
      >
        {/* Header Section */}
        <header className="mb-10 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
            The basics done thoughtfully ✨
          </h2>
          <p className="mt-3 md:mt-4 text-base md:text-lg text-muted-foreground">
            Focusing on high-impact habits by intentionally ignoring the noise.
          </p>
        </header>

        {/* Info Layout */}
        <div className="space-y-14 md:space-y-20">
          {/* Featured Point */}
          <div className="pb-4 border-b border-border">
            <h3 className="text-lg md:text-xl font-medium mb-2">
              Small expenses matter more than big ones
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
              Most overspending doesn’t come from rent it comes from food
              deliveries, subscriptions, and habits you don’t notice daily. We
              prioritize the invisible leaks.
            </p>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeatureCard
              icon={<Eye className="h-5 w-5" />}
              title="Spending patterns"
              description="Understand when and why you spend more with simple weekly and monthly patterns not complex charts."
            />

            <FeatureCard
              icon={<ShieldCheck className="h-5 w-5" />}
              title="Saving awareness"
              description="Know exactly what you’re saving without strict budgets or pressure-filled goals."
            />

            <FeatureCard
              icon={<Laugh className="h-5 w-5" />}
              title="No guilt design"
              description="Built to help you reflect, not shame you. No red warnings or aggressive alerts."
            />

            <FeatureCard
              icon={<Globe className="h-5 w-5" />}
              title="Built in public"
              description="Learning frontend first, backend later every decision is documented openly."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Feature;
