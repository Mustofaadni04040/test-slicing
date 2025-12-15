import { NavLink, useLocation } from "react-router-dom";
import Button from "../ui/Button";

export default function Navbar() {
  const navUrl = [
    { to: "/", label: "Home" },
    { to: "/talenta", label: "Talenta" },
    { to: "/klien", label: "Klien" },
    { to: "/mentor", label: "Mentor" },
    { to: "/kontak", label: "Kontak" },
  ];
  const location = useLocation();
  const disabledShadow = ["/"];

  return (
    <header
      className={`sora flex items-center w-full sticky top-0 left-0 bg-white z-50 h-16 ${
        disabledShadow.includes(location.pathname)
          ? ""
          : "shadow-[0_1px_4px_rgba(0,0,0,0.1)]"
      }`}
    >
      <div className="w-full max-w-325 mx-auto flex items-center justify-between">
        <a href="/" className="block">
          <img
            src="/assets/logo.svg"
            alt="Brand Logo"
            className="w-22.5 h-auto object-contain"
          />
        </a>

        <nav className="flex items-center gap-16">
          <ul className="flex items-center gap-8">
            {navUrl.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `hover:text-primary transition font-semibold ${
                      isActive ? "text-primary" : ""
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Button classname="bg-primary text-white py-2 px-4 rounded-full hover:bg-primary/90 transition">
          Sign Up
        </Button>
      </div>
    </header>
  );
}
