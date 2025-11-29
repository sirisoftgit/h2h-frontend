const NotifyButton: React.FC = () => {
    
    return (<div className="mr-1 hover:bg-[#F5F5F5] rounded-full w-[40px] h-[40px] flex items-center justify-center cursor-pointer">
        <div className="relative">
            <img
                src="/iconsidebar/notify.svg"
                alt="notify"
                className="w-[24px] h-[24px]"
            />
            <div className="absolute top-0 right-0 translate-y-[-50%] translate-x-[60%] rounded-full bg-[#F25555] h-[20px] w-[24px]">
                <div className="flex items-center h-full">
                    <p className="text-[#ffffff] text-center text-[12px] w-full">99</p>
                </div>
            </div>
        </div>
    </div>)
}

export default NotifyButton;