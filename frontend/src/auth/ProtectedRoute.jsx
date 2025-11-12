import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { token, user, loading } = useContext(AuthContext);

  //console.log("ProtectedRoute render", role, token, user);

  // While validating token, don't render anything (avoids flash/redirect)
  if (loading) return null; // could replace with a spinner

  // Not logged in
  if (!token) {
    const redirectTo = role ? `/${role}/auth` : "/";
    return <Navigate to={redirectTo} replace />;
  }

  // If a role is required and user role doesn't match, redirect to their dashboard
  if (role && user?.role && user.role !== role) {
    return <Navigate to={`/${user.role}`} replace />;
  }

  return children;
  
}
