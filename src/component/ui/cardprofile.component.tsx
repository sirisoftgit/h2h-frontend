import { Button } from "antd";
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/authcontext";

const CardProfile: React.FC = () => {
  const { currentUserData,logout } = useAuth();
  const handleLogout = () => {
    logout();
  };
  return (
    <div className="rounded-lg shadow-md bg-white p-3 border border-gray-100">
      <div className="text-[14px] text-gray-700 flex flex-col items-start gap-1">
        <p className="whitespace-nowrap">
          <strong>ชื่อ - นามสกุล :</strong> {currentUserData.fullName}
        </p>
        <p className="mb-4 whitespace-nowrap">
          <strong>บทบาท :</strong> {currentUserData.role}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Link
          to="/profile"
          className="flex items-center gap-2 text-gray-800 hover:text-[#009640] transition-all hover:bg-[#F5F5F5] p-2 rounded-md"
        >
          <img
            src="/icons/profile.svg"
            alt="My Profile"
            className="w-[18px] h-[18px] opacity-80"
          />
          <span className="text-[14px]">My Profile</span>
        </Link>

        <button
          className="flex items-center gap-2 text-gray-800 hover:text-[#009640] transition-all hover:bg-[#F5F5F5] p-2 rounded-md"
          onClick={() => handleLogout()}
        >
          <img
            src="/icons/logout.svg"
            alt="Logout"
            className="w-[18px] h-[18px] opacity-80"
          />
          <span className="text-[14px]">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default CardProfile;
