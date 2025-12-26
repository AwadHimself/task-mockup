import NavLink from "./NavLink";

function Navigation() {
  const navLinks = [
    { name: "Home", icon: "/home.png" },
    { name: "Our Category", icon: "/apps.png" },
    { name: "About Us", icon: "/interactive.png" },
    { name: "Contact Us", icon: "/id.png" },
    { name: "FAQs", icon: "/faq.png" },
  ];

  return (
    <div className="md:flex items-center gap-6 hidden  ">
      {navLinks.map((link) => (
        <NavLink icon={link.icon} to={link.name} key={link.name} />
      ))}
    </div>
  );
}

export default Navigation;
