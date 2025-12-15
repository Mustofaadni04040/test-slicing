import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout";
import SignIn from "../pages/auth/SignIn";
import BlogPage from "../pages/BlogPage";
import NotFound from "../pages/404";
import DashboardLayout from "../components/layouts/DashboardLayout";
import DashboardPage from "../pages/DashboardPage";
import ProtectedRoute from "./ProtectedRoute";
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [{ index: true, element: <BlogPage /> }],
  },
  {
    path: "/auth/sign-in",
    element: <SignIn />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [{ index: true, element: <DashboardPage /> }],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
