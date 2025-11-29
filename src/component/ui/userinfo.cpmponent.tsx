import { useAuth } from "../../auth/authcontext";

const UserInfo: React.FC = () => {
    const {currentUserData} = useAuth();

    return (<>
        <p className="text-[#495057] whitespace-nowrap text-[14px] font-semibold">{currentUserData.fullName}</p>
        <p className="text-[#495057] whitespace-nowrap text-[14px] font-light">{currentUserData.position}</p>
    </>)
}

export default UserInfo;