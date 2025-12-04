import { LockOutlined } from "@ant-design/icons";
export default function Error403() {
    return (
        <div className={`min-h-[calc(100vh-40px-70px)] w-full bg-[#f4f4f4] flex justify-center`}>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden mt-8 min-w-[300px] md:min-w-[450px] max-w-[90vw] h-[200px]">
                <div className="w-full h-full flex justify-center items-center ">
                    <div>
                        <div className="mx-auto flex justify-center"><LockOutlined className="text-[40px]"/></div>
                        <div className="text-[20px] mt-3"><p>403 ไม่มีสิทธิในการใช้งานระบบ</p></div>
                    </div>
                </div>
            </div>
        </div>
    );
}