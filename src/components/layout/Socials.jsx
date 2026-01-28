import React from "react";
import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  Instagram,
} from "lucide-react";

const Socials = () => {
  return (
    <div className=" flex items-center gap-5">
      <a href="https://github.com/adnanshakir" target="_blank">
        <Github className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
      </a>
      <a href="https://github.com/codebyadz" target="_blank">
        <Instagram className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
      </a>
      <a href="https://x.com/adnanxshakir" target="_blank">
        <Twitter className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
      </a>
      <a
        href="https://www.linkedin.com/in/adnan-shakir-245393368/"
        target="_blank"
      >
        <Linkedin className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
      </a>
      <a href="mailto:adnanshakir780@gmail.com">
        <Mail className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
      </a>
    </div>
  );
};

export default Socials;
