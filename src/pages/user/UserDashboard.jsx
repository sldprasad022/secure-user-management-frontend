import React, { useState } from 'react'

import { Outlet } from 'react-router-dom';
import UserHeader from '../../layouts/user/UserHeader';
import Footer from '../../layouts/common/Footer';

const UserDashboard = () => {

  return (
   <div className="min-h-screen bg-gray-100">

      <UserHeader />

      <main className="p-6">
        <Outlet />
      </main>

      <Footer/>

    </div>
  );
};

export default UserDashboard;
