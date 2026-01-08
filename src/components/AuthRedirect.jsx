import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLoader from "./AuthLoader";

export default function AuthRedirect() {
  const { user, loading } = useAuth();

  if (loading) return <AuthLoader />;

  return user
    ? <Navigate to="/home" replace />
    : <Navigate to="/login" replace />;
}
