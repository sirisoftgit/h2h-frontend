import { Routes } from "react-router-dom";
import { AuthProvider } from "../auth/authcontext";
import AuthController from "./auth.controller";
import ErrorController from "./error.controller";
import TestController from "./test.controller";

function MainController() {
    return (
        <AuthProvider>
            <Routes>
                {AuthController}
                {ErrorController}
                {TestController}
            </Routes>
        </AuthProvider>
    );
}

export default MainController;