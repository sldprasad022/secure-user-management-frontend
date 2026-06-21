import React, { useState, useRef, useEffect } from "react";
import { TiUser } from "react-icons/ti";
import { FaBars } from "react-icons/fa";
import { toast } from "react-toastify";
import { NavLink, useNavigate } from "react-router-dom";
import dashboard from '../../assets/dashboard.png'
import profilelogo from '../../assets/profilelogo.png'
import UpdateProfileModal from "../../components/user/UpdateProfileModal";
import ChangePasswordModal from "../../components/user/ChangePasswordModal";

const UserHeader = ({ toggleSidebar }) => {
  const navigateTo = useNavigate();
  const dropdownRef = useRef(null);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [showProfileModal, setShowProfileModal] = useState(false);

  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);

  const handleUpdate = ()=>{
    setShowProfileModal(true);
    setIsDropdownOpen(false);
  }

  const handleChange = ()=>{
    setShowChangePasswordModal(true);
    setIsDropdownOpen(false);
  }

  const handleLogout = () => {
    sessionStorage.clear();
    localStorage.clear();

    toast.success("Logout Successful");

    navigateTo("/", { replace: true });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown",handleClickOutside);
    };
  }, []);

  return (
    <>
      <header className="bg-white shadow-md p-6 flex items-center justify-between font-[Roboto] font-medium">

       <div className='flex items-center gap-3'>
            <img src={dashboard} alt='dashboard' className='h-14 bg-white ps-3 hidden lg:block' />
            <h1 className='text-xl text-black p-3 hidden lg:block'>SLD</h1>
        </div>

        <div className="hidden lg:flex items-center gap-5 xl:gap-10 text-[#000] font-medium text-base">
          <NavLink to="/user-dashboard" className={({ isActive }) => ` ${isActive ? 'border-[#55833D]' : 'border-transparent'}  pb-2 border-b-2 text-[#000] lg:text-base xl:text-xl `}>Home</NavLink>
          <NavLink to="/user-dashboard/about"  className={({ isActive }) =>` ${isActive ? 'border-[#55833D]' : 'border-transparent'}  pb-2 border-b-2 text-[#000] lg:text-base xl:text-xl `}>About</NavLink>
          <NavLink to="/user-dashboard/contact"  className={({ isActive }) =>` ${isActive ? 'border-[#55833D]' : 'border-transparent'}  pb-2 border-b-2 text-[#000] lg:text-base xl:text-xl `}>Contact</NavLink>
         
        </div>

        {/* User Icon */}
        <div className="relative" ref={dropdownRef}>
          <button className='text-3xl' onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <img src={profilelogo} alt='profile' className='h-14'/>
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 top-12 w-52 bg-white shadow-lg rounded-md border z-50">
              <button  className="w-full text-left px-4 py-3 hover:bg-gray-100">
                {sessionStorage.getItem("userName")}
              </button>
              <button onClick={handleUpdate} className="w-full text-left px-4 py-3 hover:bg-gray-100">
                Update Profile
              </button>
              <button onClick={handleChange} className="w-full text-left px-4 py-3 hover:bg-gray-100">
                Change Password
              </button>
              <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-red-600 hover:bg-gray-100">
                Logout
              </button>

            </div>
          )}
        </div>
      </header>


      {showProfileModal && (
        <div className='fixed flex items-center justify-center inset-0 z-50 bg-opacity-50'>
          <div className='relative w-[29%] max-w-6xl'>
            <button className='absolute top-2 right-4 text-2xl' onClick={() => setShowProfileModal(false)}>
              X
            </button>
          <UpdateProfileModal onClose={() => setShowProfileModal(false)}/>
          </div>
        </div>
      )}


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
  );
};

export default UserHeader;