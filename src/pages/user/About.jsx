import React from 'react'

const About = () => {
  return (
    <div className='font-[Roboto]'>
      
         <div className="bg-orange-400 rounded-xl shadow p-2 mt-2 mb-4">

            <h2 className="text-2xl font-bold mb-4">Project Overview</h2>

            <p className="leading-8 text-xl">
                This application demonstrates a complete enterprise-grade
                authentication and user management workflow. Users can register
                through OTP verification, login securely using JWT tokens,
                update profiles, change passwords, and recover accounts through
                forgot-password functionality.
            </p>

            <p className="leading-8 mt-4 text-xl">
                Administrators can manage users, activate/deactivate accounts,
                search users, monitor user statistics, and perform role-based
                operations through a dedicated admin dashboard.
            </p>

      </div>

      <div className="bg-orange-400 rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-4">
          Implemented Features
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="border rounded-lg p-4 bg-white">
            User Registration with OTP Verification
          </div>
          <div className="border rounded-lg p-4 bg-white">
           JWT Authentication
          </div>
          <div className="border rounded-lg p-4 bg-white">
            Role Based Authorization
          </div>
          <div className="border rounded-lg p-4 bg-white">
           Forgot Password Workflow
          </div>
          <div className="border rounded-lg p-4 bg-white">
            Profile Management
          </div>
          <div className="border rounded-lg p-4 bg-white">
            Change Password
          </div>
          <div className="border rounded-lg p-4 bg-white">
           Admin User Management
          </div>
          <div className="border rounded-lg p-4 bg-white">
            Responsive UI Design
          </div>
        </div>
      </div>      
    </div>
  )
}

export default About
