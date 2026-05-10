import { Navigate } from "react-router-dom";

const ProtectedRoute = ({
  children,
}) => {

  const token =
    localStorage.getItem(
      "token"
    );

  const user = JSON.parse(
    localStorage.getItem(
      "user"
    )
  );

  if (!token) {
    return (
      <Navigate to="/login" />
    );
  }

  // Recruiter trying student pages
  if (
    user?.role ===
      "recruiter" &&
    window.location.pathname !==
      "/recruiter"
  ) {
    return (
      <Navigate to="/recruiter" />
    );
  }

  return children;
};

export default ProtectedRoute;