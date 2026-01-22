import { Routes } from "react-router-dom";
import { AuthProvider } from "../auth/authcontext";
import AuthController from "./auth.controller";
import MasterController from "./master.controller";
import ErrorController from "./error.controller";
import RequestFormController from "./requestform.controller";
import SuperCheckerAssignController from "./supercheckerassign.controller";
import ReportController from "./report.controller";
import LoanOfficerController from "./loanofficer";
import ScrollToTop from "../component/ui/scrolltotop";

function MainController() {
    return (
        <AuthProvider>
            <ScrollToTop />
            <Routes>
                {AuthController}
                {MasterController}
                {RequestFormController}
                {SuperCheckerAssignController}
                {ReportController}
                {LoanOfficerController}
                {ErrorController}
            </Routes>
        </AuthProvider>
    );
}

export default MainController;