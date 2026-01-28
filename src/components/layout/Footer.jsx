import Socials from "./Socials";

const Footer = () => {
  return (
    <footer className="border-t px-6 md:px-12 py-8">
      <div
        className="
    mx-auto
    flex flex-col md:flex-row
    items-start md:items-center
    justify-between
    gap-4 md:gap-6
  "
      >
        <p className="text-sm text-muted-foreground">
          Built by Adnan · Modo © {new Date().getFullYear()}
        </p>

        <div className="pt-2 md:pt-0">
          <Socials />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
