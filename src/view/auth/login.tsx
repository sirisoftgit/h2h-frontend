import { Link } from "react-router-dom";
import { useAuth } from "../../auth/authcontext";

export default function LoginPage() {
    const { isAuthenticated, login, logout } = useAuth();

    const loginToggle = () => {
        if (isAuthenticated) {
            logout()
        }
        else {
            login({
                id: "",
                name: ""
            })
        }
    }

    return (<></>);
}