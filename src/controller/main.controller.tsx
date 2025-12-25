import { Routes } from "react-router-dom";
import { AuthProvider } from "../auth/authcontext";
import AuthController from "./auth.controller";
import MasterController from "./master.controller";
import ErrorController from "./error.controller";
import RequestFormController from "./requestform.controller";
import SuperCheckerAssignController from "./supercheckerassign.controller";
import ReportController from "./report.controller";

function MainController() {
    return (
        <AuthProvider>
            <Routes>
                {AuthController}
                {MasterController}
                {RequestFormController}
                {SuperCheckerAssignController}
                {ReportController}
                {ErrorController}
            </Routes>
        </AuthProvider>
    );
}

export default MainController;