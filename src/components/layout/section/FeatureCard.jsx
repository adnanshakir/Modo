import React from "react";

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="group flex items-start gap-4">
      {/* Icon wrapper */}
      <div className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-all duration-200 ease-out group-hover:scale-120 group-hover:text-black">
        {icon}
      </div>

      {/* Text */}
      <div>
        <h4 className="text-lg font-medium">{title}</h4>
        <p className="mt-1 text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;
