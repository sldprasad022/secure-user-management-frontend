import React from "react";

const Home = () => {
  return (
    <div className="space-y-6 font-[Roboto]">

       <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white rounded-2xl p-12 shadow-lg mt-10">
        <h1 className="text-4xl font-bold mb-3">
          Welcome, {sessionStorage.getItem("userName")} 👋
        </h1>
        <p className="text-xl">
          Secure User Management System
        </p>
      </div>

      <div className="mt-12">
        <p className="bg-sky-400  leading-8 p-12 rounded-lg text-2xl">
          Secure User Management System is a full-stack web application
          developed using React, Spring Boot, Spring Security, JWT
          Authentication, and MySQL. The application provides secure user
          registration, login, profile management, password recovery,
          role-based authorization, and administrative user management.
        </p>
      </div>

      
    </div>
  );
};

export default Home;