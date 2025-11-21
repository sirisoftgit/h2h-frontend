import AuthService from "../../service/auth.service";
import { IUser } from "../../model/user.model";
import { useAuth } from "../../auth/authcontext";
import { useState } from "react";
import InputPassword from "../../component/ui/inputpassword.component";
import InputText from "../../component/ui/inputtext.component";
import { Button } from "../../component/ui/button.component";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { isAuthenticated, login, logout } = useAuth();

  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const navigate = useNavigate();

  // const handleLogin = () => {
  //   AuthService.login(username, password)
  //     .then((res) => {
  //       console.log(res);
  //       return
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // };

  const handleLogin = () => {
    AuthService.login(username)
      .then((res) => {
        console.log("Login success:", res);

        // เรียก login ของ AuthContext ด้วย token ที่ถูกต้อง
        login({ employeecode: username }, res.Token);

        navigate("/master/role/list")
      })
      .catch((err) => {
        console.log("Login error:", err);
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
          <img src="/icons/BaacIcon.svg" alt="BAAC Logo" className=" mb-6" />
          <div className="text-[40px] font-bold text-shadow">
            ระบบจดทะเบียนสัญญาหลักประกัน
          </div>
          <div className="text-[40px] font-bold text-shadow mt-2">
            ทางธุรกิจแบบ Host to Host
          </div>
        </div>
      </div>

      {/* ด้านขวา */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 px-8 bg-white">
        <div className="flex flex-col items-center w-full text-white px-6 relative lg:hidden">
          <div className="z-10 flex flex-col items-center text-center ">
            <img
              src="/icons/BaacIcon.svg"
              alt="BAAC Logo"
              className="w-[148px] h-[148px] mb-6"
            />
          </div>
        </div>

        <div className="w-full max-w-md">
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-center text-[#4A9B4C] font-bold text-[30px] mb-8">
              BAAC BANKING
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-[#008000] font-semibold mb-1">
                  Username
                </label>
                <InputText
                  value={username}
                  placeholder="Enter your username"
                  onChange={(v) => {
                    console.log("รหัสผ่านที่กรอก:", v);
                    setUsername(v);
                  }}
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

              <div className="flex justify-end items-center text-sm font-medium">
                <a href="#" className="text-[#008000]">
                  Forgot password?
                </a>
              </div>
              <div className="h-[40px]">
              <Button
                text="Login"
                bgColor="#20A258"
                onClick={handleLogin}
              />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
