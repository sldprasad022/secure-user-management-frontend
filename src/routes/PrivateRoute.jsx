import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const PrivateRoute = ({
  element: Component,
  requiredRole,
}) => {

  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  if (!token || !role) {
    return <Navigate to="/" />;
  }

  try {

    const decoded = jwtDecode(token);

    const currentTime = Date.now() / 1000;

    if (decoded.exp < currentTime) {

      sessionStorage.clear();
      localStorage.clear();

      return <Navigate to="/" />;
    }

    if (requiredRole && role !== requiredRole) {

      sessionStorage.clear();
      localStorage.clear();

      return <Navigate to="/" />;
    }

    return <Component />;

  } catch (error) {

    sessionStorage.clear();
    localStorage.clear();

    return <Navigate to="/" />;
  }
};

export default PrivateRoute;