import React from "react";

const CopyrightBar: React.FC = () => {
  return (
    <div className="absolute bottom-0 left-0 w-[100vw] h-[30px] flex items-center justify-center text-center text-[14px] font-light bg-[#047857] text-white">
      <small>© All Rights Reserved. BAAC Version 1.0.0</small>
    </div>
  );
};

export default CopyrightBar;
