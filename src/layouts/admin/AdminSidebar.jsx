import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {FaUsers,FaChartPie,FaSignOutAlt,} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { toast } from "react-toastify";

const AdminSidebar = () => {
  const navigateTo = useNavigate();

  const menuItems = [
    {
      id: 1,
      label : "Home",
      path: "/admin-dashboard",
      icon: <MdDashboard size={20} />,
    }
  ];

  const handleLogout = () => {
    sessionStorage.clear();
    localStorage.clear();
    toast.success("Logout Successful");
    navigateTo("/", { replace: true });
  };

  return (
    <div className="h-full bg-white border-r border-gray-200 flex flex-col">
   
      <div className="flex-1 px-4 py-6">

        <div className="space-y-2">

          {menuItems.map((eachItem) => (
            <NavLink key={eachItem.id}
                to={eachItem.path}
                end={eachItem.path === "/admin-dashboard"}
                className={({ isActive }) =>`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${isActive ? "bg-blue-600 text-white shadow-md" : "text-gray-600 hover:bg-gray-100"}`}
                >
                {eachItem.icon}
                <span className="font-medium">
                    {eachItem.label}
                </span>
            </NavLink>
          ))}

        </div>
      </div>

      <div className="p-4">
        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition">
          <FaSignOutAlt />
           Logout
        </button>
      </div>

    </div>
  );
};

export default AdminSidebar;