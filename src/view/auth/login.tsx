import { Link } from "react-router-dom";
import { useAuth } from "../../auth/authcontext";
import { InputPassword } from "../../component/ui";
import { useState } from "react";

export default function LoginPage() {
  const { isAuthenticated, login, logout } = useAuth();

  const [password, setPassword] = useState("");

  const loginToggle = () => {
    if (isAuthenticated) logout();
    else
      login({
        id: "",
        name: "",
      });
  };

  return (
    <div className="flex h-screen w-screen">
      {/* ด้านซ้าย */}
      <div
        className="hidden lg:flex flex-col items-center w-1/2 text-white px-12 relative"
        style={{
          backgroundImage: "url('/images/baac-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 flex flex-col items-center text-center top-[196px]">
          <img
            src="/icons/BaacIcon.svg"
            alt="BAAC Logo"
            className=" mb-6"
          />
          <p className="font-bold text-shadow">
            ระบบจดทะเบียนสัญญาหลักประกัน
          </p>

          <p className="font-bold text-shadow">
            ทางธุรกิจแบบ Host to Host 
          </p>
        </div>
      </div>

      {/* ด้านขวา */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 px-8 bg-white">
        <div className="w-full max-w-md">
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-center text-[#4A9B4C] font-bold text-[40px] mb-8">
              BAAC BANKING
            </h2>
            <form className="space-y-5">
              <div>
                <label className="block text-[#008000] font-semibold mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-[#008000]"
                />
              </div>

              <div>
                <label className="block text-[#008000] font-semibold mb-1">
                  Password
                </label>
                <div className="relative">
                  <InputPassword
                    value={password}
                    onChange={(v) => {
                      console.log("รหัสผ่านที่กรอก:", v);
                      setPassword(v);
                    }}
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              <div className="flex justify-end items-center text-sm ">
                <a href="#" className="text-[#008000]">
                  Forgot password?
                </a>
              </div>

              <button
                type="button"
                onClick={loginToggle}
                className="w-full bg-[#008000] text-white py-2 rounded-md hover:bg-[#006b00] transition"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
