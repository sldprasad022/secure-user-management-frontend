import React from 'react'
import AdminHeader from '../../layouts/admin/AdminHeader'
import AdminSidebar from '../../layouts/admin/AdminSidebar'
import { Outlet } from 'react-router-dom';
import { useState } from 'react';

const AdminDashboard = () => {

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  return (

    <div className="h-screen flex flex-col bg-slate-100">

      <AdminHeader toggleSidebar={() =>setIsSidebarOpen(!isSidebarOpen)}/>

      <div className="flex flex-1 overflow-hidden">
        <div className={`${isSidebarOpen? "w-64": "hidden"}`}>
          <AdminSidebar />
        </div>
        <div className="flex-1 overflow-y-auto bg-slate-100 p-6">
          <Outlet />
        </div>
      </div>

</div>
  )
}

export default AdminDashboard;
