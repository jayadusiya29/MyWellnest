import { Navigate, useLocation } from "react-router-dom";

const isValidToken = (token) => {
  // Simplified validation - just check if token exists and is not empty
  if (!token || typeof token !== "string") return false;
  
  const trimmedToken = token.trim();
  if (!trimmedToken || trimmedToken === "undefined" || trimmedToken === "null") {
    return false;
  }
  
  // For now, just return true if token exists
  // We'll let the backend validate the actual token
  return true;
};

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const token = localStorage.getItem("token");

  console.log("ProtectedRoute check - Path:", location.pathname, "Token exists:", !!token);

  if (!isValidToken(token)) {
    console.warn("ProtectedRoute: redirecting to login");
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
