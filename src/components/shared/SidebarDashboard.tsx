import { Link, useLocation } from "react-router-dom";

interface MenuItem {
  img?: string;
  label: string;
  url?: string;
}

interface MenuSection {
  title?: string;
  items: MenuItem[];
}

const menuSections: MenuSection[] = [
  {
    items: [
      {
        img: "/assets/icons/grid-fill.png",
        label: "Dashboard",
        url: "/dashboard",
      },
      { img: "/assets/icons/coin.svg", label: "Token", url: "/token" },
    ],
  },
  {
    title: "DATA",
    items: [
      { img: "/assets/icons/data-2.svg", label: "Category", url: "/category" },
      { img: "/assets/icons/scroll.svg", label: "Source", url: "/source" },
      {
        img: "/assets/icons/electricity.svg",
        label: "Gateway",
        url: "/gateway",
      },
      { img: "/assets/icons/hierarchy.svg", label: "Mapper", url: "/mapper" },
    ],
  },
  {
    title: "Gorilla",
    items: [
      {
        img: "/assets/icons/code.svg",
        label: "Module Prompt",
        url: "/module-prompt",
      },
    ],
  },
  {
    title: "SETTING",
    items: [
      {
        img: "/assets/icons/profile.svg",
        label: "User Management",
        url: "/user",
      },
      { img: "/assets/icons/security-safe.svg", label: "Role", url: "/role" },
    ],
  },
];

export default function SidebarDashboard() {
  const location = useLocation();
  return (
    <aside className="sticky top-0 left-0 h-screen border-r bg-white flex flex-col gap-5 flex-1 p-6">
      <div>
        <img
          src="/assets/logo.svg"
          alt="Brand Logo"
          className="w-22.5 h-auto object-contain"
        />
      </div>

      <nav>
        {menuSections.map((section, idx) => (
          <div key={idx} className="mt-4">
            {section.title && (
              <p className="px-3 mb-4 text-[11px] font-semibold text-gray-400 uppercase">
                {section.title}
              </p>
            )}

            <div className="space-y-1">
              {section.items.map((item, index) => (
                <Link
                  to={item.url!}
                  key={index}
                  className={`flex items-center gap-3 p-3 font-medium rounded-md text-sm cursor-pointer transition
                    ${
                      item.url === location.pathname
                        ? "bg-primary text-white shadow"
                        : "text-gray-700 hover:bg-gray-100"
                    }
                  `}
                >
                  <img src={item.img} alt="icon" className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
