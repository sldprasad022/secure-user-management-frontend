import React, { useState, useRef, useEffect } from 'react';
import dashboard from '../../assets/dashboard.png'
import profilelogo from '../../assets/profilelogo.png'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { FiMenu } from "react-icons/fi";
import { FaUser } from "react-icons/fa";
import ChangePasswordModal from '../../components/user/ChangePasswordModal';

const AdminHeader = ({toggleSidebar}) => {
    
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

   const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);

  const dropdownRef = useRef(null); 
  
  const navigateTo = useNavigate();

  const handleLogOut = () => {
    sessionStorage.clear();
    localStorage.clear();
    toast.success('Logout Successfull');
    navigateTo('/', { replace: true });
  }


  const handleChangePassword = () => {
    setIsDropdownOpen(false);
    setShowChangePasswordModal(true);
  }

  // Detect clicks outside the dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <>
      <div className="flex justify-between py-6 px-8 shadow-[0px_2px_16px_0px_rgba(0,0,0,0.16)] bg-[#FEFEFE] relative">
        <div className='flex items-center gap-8'>
            <img src={dashboard} alt='dashboard' className='h-14 bg-white ps-3 hidden lg:block' />
            <h1 className='text-3xl text-black p-3 hidden lg:block'>Admin Dashboard</h1>
        </div>


        <div className='relative pe-4 pt-2 hidden lg:block' ref={dropdownRef}>
                <button className='text-3xl' onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                    <img src={profilelogo} alt='profile' className='h-14 ' />
                </button>
          {isDropdownOpen && (
                <div className='absolute top-15 right-2  bg-blue-200  w-52 flex flex-col items-center justify-center z-50 font-semibold'>
                <button className='w-full p-2 text-center border-b border-gray-500 hover:bg-blue-400 rounded-lg'>{(sessionStorage.getItem("userName"))}</button>
                <button className='w-full p-2 text-center border-b border-gray-500 hover:bg-blue-400 rounded-lg'onClick={handleChangePassword}>Change Password</button>
                <button className='w-full p-2 text-center border-b border-gray-500 hover:bg-blue-400 rounded-lg' onClick={handleLogOut}>Log out</button>
                </div>
            )}
        </div>

          {/* For Tab Screens */}
          <div className='py-5 pl-8 flex justify-between items-center lg:hidden'>
            <button className='text-3xl' onClick={toggleSidebar}>
                <FaUser />
            </button>
          </div>

      </div>


      {showChangePasswordModal && (
        <div className='fixed flex items-center justify-center inset-0 z-50 bg-opacity-50'>
          <div className='relative w-[29%] max-w-6xl'>
            <button className='absolute top-2 right-4 text-2xl' onClick={() => setShowChangePasswordModal(false)}>
              X
            </button>
           <ChangePasswordModal onClose={() => setShowChangePasswordModal(false)} />
          </div>
        </div>
      )}

    
    </>
  )
}

export default AdminHeader