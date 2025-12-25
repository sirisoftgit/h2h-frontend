import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import InsuranceregistrationCancelPage from "../view/request-form/request-form-cancel/list";
import FileAttachment from "../view/request-form/fileattachment/fileattachment";
import InsuranceregistrationChangePage from "../view/request-form/request-form-change/list";
import Insuranceregistration from "../view/request-form/businesssecurityagreement/list";
import LoanOfficer from "../view/loan-officer/list";

const LoanOfficerController = (
    <>
        <Route element={<ProtectedRoute />}>
            <Route path="/loan-officer" element={<LoanOfficer />} />
            <Route path="/loan-officer/insuranceregistration/:id" element={<Insuranceregistration />} />
            <Route path="/loan-officer/fileattachment/:id" element={<FileAttachment />} />
            <Route path="/loan-officer/insuranceregistration-change/:id" element={<InsuranceregistrationChangePage />} />
            <Route path="/loan-officer/insuranceregistration-cancel/:id" element={<InsuranceregistrationCancelPage />} />
        </Route>
    </>
);

export default LoanOfficerController;