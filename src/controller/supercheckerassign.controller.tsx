import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import SuperCheckerAssignTask from "../view/super-checker-assign/list";
import RequestFormListForMakerChecker from "../view/super-checker-assign/listformakerchecker";
import FileAttachment from "../view/request-form/fileattachment/fileattachment";
import InsuranceregistrationChangePage from "../view/request-form/request-form-change/list";
import InsuranceregistrationCancelPage from "../view/request-form/request-form-cancel/list";
import Insuranceregistration from "../view/request-form/businesssecurityagreement/list";
import ReportTaskTracking from "../view/super-checker-assign/report";
import GroupAssignTask from "../view/super-checker-assign/group";

const SuperCheckerAssignController = (
  <>
    <Route element={<ProtectedRoute permissionCat={[5]} />}>
      <Route path="/super-checker-assign" element={<SuperCheckerAssignTask />} />
      <Route path="/super-checker-report" element={<ReportTaskTracking />} />
      <Route path="/super-checker-group" element={<GroupAssignTask />} />
    </Route>
    <Route element={<ProtectedRoute permissionCat={[4]} />}>
      <Route path="/maker-checker-task" element={<RequestFormListForMakerChecker />} />
    </Route>
    <Route element={<ProtectedRoute permissionCat={[4]} />}>
      <Route path="/maker-checker-task/insuranceregistration/:id" element={<Insuranceregistration />} />
      <Route path="/maker-checker-task/fileattachment/:id" element={<FileAttachment />} />
      <Route path="/maker-checker-task/insuranceregistration-change/:id" element={<InsuranceregistrationChangePage />} />
      <Route path="/maker-checker-task/insuranceregistration-cancel/:id" element={<InsuranceregistrationCancelPage />} />
    </Route>
  </>
);

export default SuperCheckerAssignController;