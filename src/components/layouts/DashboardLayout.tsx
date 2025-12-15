import { Outlet } from "react-router-dom";
import SidebarDashboard from "../shared/SidebarDashboard";
import NavbarDashboard from "../shared/NavbarDashboard";

export default function DashboardLayout() {
  return (
    <div className="lg:grid lg:grid-cols-12 min-h-screen">
      <div className="w-full lg:relative lg:col-span-2">
        <SidebarDashboard />
      </div>

      <div className="w-full lg:col-span-10">
        <NavbarDashboard />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
