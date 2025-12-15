import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = localStorage.getItem("user");
  const token = JSON.parse(user!)?.accessToken;
  return token ? children : <Navigate to="/auth/sign-in" replace />;
}
