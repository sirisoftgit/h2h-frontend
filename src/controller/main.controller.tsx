import { Routes } from "react-router-dom";
import { AuthProvider } from "../auth/authcontext";
import AuthController from "./auth.controller";
import ErrorController from "./error.controller";

function MainController() {
    return (
        <AuthProvider>
            <Routes>
                {AuthController}
                {ErrorController}
            </Routes>
        </AuthProvider>
    );
}

export default MainController;