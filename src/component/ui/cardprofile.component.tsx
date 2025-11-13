import React from "react";

const CardProfile: React.FC = () => {
  return (
    <div className="w-[238px] h-[158px] rounded-lg shadow-md bg-white p-3 border border-gray-100">
      <div className="text-[14px] text-gray-700 flex flex-col items-start gap-1">
        <p>
          <strong>ชื่อ - นามสกุล :</strong> บุญญฤธิ์ นวลชนะ
        </p>
        <p className="mb-4">
          <strong>บทบาท :</strong> ผู้ดูแลระบบ
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <a
          href="#"
          className="flex items-center gap-2 text-gray-800 hover:text-[#009640] transition-all"
        >
          <img
            src="/icons/profile.svg"
            alt="My Profile"
            className="w-[18px] h-[18px] opacity-80"
          />
          <span className="text-[14px]">My Profile</span>
        </a>

        <a
          href="#"
          className="flex items-center gap-2 text-gray-800 hover:text-[#009640] transition-all"
        >
          <img
            src="/icons/logout.svg"
            alt="Logout"
            className="w-[18px] h-[18px] opacity-80"
          />
          <span className="text-[14px]">Logout</span>
        </a>
      </div>
    </div>
  );
};

export default CardProfile;

