import AuthService from "../../service/auth.service";
import { useAuth } from "../../auth/authcontext";
import { useState } from "react";
import InputPassword from "../../component/ui/inputpassword.component";
import InputText from "../../component/ui/inputtext.component";
import { Button } from "../../component/ui/button.component";
import { useLocation, useNavigate } from "react-router-dom";
import { useToast } from "../../component/ui/toastnotify.component";
import { useLoading } from "../../component/ui/loading.component";
import { IUser } from "../../model/user.model";
import { useDialog } from "../../component/ui/dialog.component";

export const LOGIN_PAGE = import.meta.env.VITE_LOGIN_PAGE || "";

export default function LoginPage() {
  const { login } = useAuth();
  const { error } = useToast();
  const { showLoading, hideLoading } = useLoading();
  const [submited, setSubmited] = useState<boolean>(false);
  const { openErrorDialog, openConfirmDialog } = useDialog();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const [fieldError, setFieldError] = useState<{ username?: string; password?: string }>({});

  const getBackendErrorMessage = (err: any) => {
    return (
      err?.error ||
      err?.response?.data?.error ||
      err?.response?.data?.message ||
      err?.message ||
      "เกิดข้อผิดพลาด กรุณาลองใหม่"
    );
  };
  const location = useLocation(); // เอา path ปัจจุบัน

  console.log("location.pathname", location.pathname)

  const redirectUrl = btoa(location.pathname); // encode base64

  const base64LoginPage = btoa(LOGIN_PAGE); // encode base64

  const handleLogin = () => {
    setSubmited(true)

    if (!username || !password) {
      return
    }

    showLoading()
    AuthService.login(username, password)
      .then((res) => {
        setFieldError({});
        const userData: IUser = {
          employeeId: res.employeeId,
          employeecode: username,
          role: res.role,
          fullName: res.fullName,
          position: res.position,
          isRm1: res.isRm1,
          isRm2: res.isRm2,
          isMaker: res.isMaker,
          isChecker: res.isChecker,
          isSuperChecker: res.isSuperChecker,
          isLoanOfficer: res.isLoanOfficer,
          org48BranchCode: res.org48BranchCode,
          branchName: res.branchName,
          navigatePath: res.navigatePath,
          regionName: res.regionName,
          provinceName: res.provinceName,
          baacProvinceId : res.baacProvinceId,
          baacRegionId : res.baacRegionId
        };
        login(userData, res);
        navigate(res.navigatePath)
        hideLoading()
      })
      .catch((err) => {

        if (err.response_message === "account locked") {
          openErrorDialog({
            title: "เข้าสู่ระบบผิดพลาด",
            message: "ล็อกบัญชีชั่วคราวเป็นระยะเวลา " + err.unlock_in_secs + " นาที"
          })
        } else if (err.error === "missing accessable") {
          openErrorDialog({
            title: "เข้าสู่ระบบผิดพลาด",
            message: "ไม่มีสิทธิ์เข้าใช้งาน"
          })
        } else if (err?.response_data?.change_password_url !== undefined && err.response_data.change_password_url !== "") {
          openConfirmDialog({
            title: "เข้าสู่ระบบผิดพลาด",
            message: `ไม่สามารถเข้าสู่ระบบได้ เนื่องจากรหัสผ่านหมดอายุ กรุณากดปุ่ม "ยืนยัน" <br> เพื่อดำเนินการเปลี่ยนรหัสผ่าน <br> หมายเหตุ : กรุณาเปลี่ยนรหัสผ่านภายใน 15 นาที`,
            onClose: () => { },
            onConfirm: () => {
              var endpoint: string = err.response_data.change_password_url + `&redirecturl=` + base64LoginPage
              window.location.href = endpoint
            }
          })
        }
        else {
          // error({ title: err.error })
          setFieldError({
            username: "รหัสพนักงานไม่ถูกต้อง กรุณาตรวจสอบ",
            password: "รหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบ",
          });
        }

        // error({ title: "เข้าสู่ระบบไม่สำเร็จ" })
        // setFieldError({
        //   username: "รหัสพนักงานไม่ถูกต้อง กรุณาตรวจสอบ",
        //   password: "รหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบ",
        // });

        // openErrorDialog({
        //   title: "เข้าสู่ระบบผิดพลาด",
        //   message: getBackendErrorMessage(err),
        // });
        hideLoading()
      });
  };

  return (
    <div className="flex h-screen w-screen">
      {/* ด้านซ้าย */}
      <div
        className="hidden lg:flex flex-col items-center w-1/2  text-white px-12 relative"
        style={{
          backgroundImage: "url('/images/baac-bg2.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="relative z-10 flex flex-col items-center text-center top-[60px]">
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
                  รหัสพนักงาน
                </label>
                <InputText required={true}
                  value={username}
                  placeholder="รหัสพนักงาน"
                  onChange={(v) => {
                    setUsername(v);
                  }}
                  submited={submited}
                  invalid={!!fieldError.username}
                  forceErrorMessage={fieldError.username}
                />
              </div>

              <div>
                <label className="block text-[#008000] font-semibold mb-1">
                  รหัสผ่าน
                </label>
                <div className="relative">
                  <InputPassword required={true}
                    value={password}
                    onChange={(v) => {
                      setPassword(v);
                    }}
                    submited={submited}
                    placeholder="รหัสผ่าน"
                    invalid={!!fieldError.password}
                    forceErrorMessage={fieldError.password}
                  />
                </div>
              </div>

              <div className="flex justify-end items-center text-sm font-medium">
                {/* <a href={`http://172.26.82.211:9105/resetpassword?redirecturl=${redirectUrl}`} className="text-[#008000]"> */}
                <a href={"http://172.26.82.211:9105/resetpassword?redirecturl=aHR0cHM6Ly9sZGRkZXYuYXBwLmJhYWMub3IudGgvbG9naW4="} className="text-[#008000]">
                  ลืมรหัสผ่าน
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
