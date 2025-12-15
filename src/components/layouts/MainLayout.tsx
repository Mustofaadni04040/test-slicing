import { Outlet } from "react-router-dom";
import Navbar from "../shared/Navbar";

export default function MainLayout() {
  return (
    <div className="w-full flex flex-col gap-0">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
