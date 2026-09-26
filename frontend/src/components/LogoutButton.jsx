import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import { authAPI } from "../api/api";
import { LogOut } from "lucide-react";

const LogoutButton = ({ className = "", children }) => {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      // Call logout API
      await authAPI.logout();

      // Clear local storage
      localStorage.removeItem("token");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userRole");
      localStorage.removeItem("userId");

      // Update redux state
      dispatch(logout());

      // Redirect to admin login page
      navigate("/admin-signin");
    } catch (error) {
      console.error("Logout failed:", error);
      // Even if API call fails, clear local data and redirect
      localStorage.clear();
      dispatch(logout());
      navigate("/admin-signin");
    }
  };

  return (
    <button
      className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors"
      title="Logout"
      onClick={handleLogout}
    >
      <LogOut className="w-4 h-4 text-slate-400 hover:text-red-400 transition-colors" />
    </button>
  );
};

export default LogoutButton;
