import Button from "../ui/Button";
import { formatDateID } from "../../utils/formatDate";

export default function NavbarDashboard() {
  return (
    <header className="sora flex items-center w-full sticky top-0 left-0 bg-white z-50 h-16 p-8 border-b">
      <div className="w-full mx-auto flex items-center justify-between">
        <a href="/dashboard" className="flex items-center gap-3 font-semibold">
          <img
            src="/assets/icons/menu.svg"
            alt="menu icon"
            className="w-6 h-auto object-contain"
          />
          Dashboard
        </a>

        <div className="flex items-center gap-7">
          <div className="flex items-center gap-3">
            <img
              src="/assets/icons/clock.svg"
              alt="clock icon"
              className="w-5 h-5"
            />
            <span className="text-xs text-slate-400">
              {formatDateID(new Date())}
            </span>
          </div>

          <div className="space-x-3">
            <Button>
              <img
                src="/assets/icons/search-normal.svg"
                alt="search icon"
                className="w-5 h-5"
              />
            </Button>
            <Button>
              <img
                src="/assets/icons/notification.svg"
                alt="notification icon"
                className="w-5 h-5"
              />
            </Button>
            <Button>
              <img
                src="/assets/icons/user.svg"
                alt="user icon"
                className="w-5 h-5"
              />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
