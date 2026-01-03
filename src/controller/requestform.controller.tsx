import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import RequestFormList from "../view/request-form/list";
import RequestFormSearchCreateNew from "../view/request-form/searchnewrequest";
import Insuranceregistration from "../view/request-form/businesssecurityagreement/list";
import FileAttachment from "../view/request-form/fileattachment/fileattachment";
import RequestFormSearchCreateEdit from "../view/request-form/searcheditrequest";
import InsuranceregistrationChangePage from "../view/request-form/request-form-change/list";
import InsuranceregistrationCancelPage from "../view/request-form/request-form-cancel/list";
import RequestFormExternalCreateNew from "../view/request-form/externalnewrequest";

const RequestFormController = (
  <>
    <Route element={<ProtectedRoute permissionCat={[3]} />}>
      <Route path="/request-form" element={<RequestFormList />} />
      <Route path="/request-form/search-for-create" element={<RequestFormSearchCreateNew />} />
      <Route path="/request-form/search-for-create/:mode" element={<RequestFormSearchCreateEdit />} />
      <Route path="/request-form/external-create/:id" element={<RequestFormExternalCreateNew />} />
    </Route>
    <Route element={<ProtectedRoute permissionCat={[3]} />}>
      <Route path="/request-form/insuranceregistration/:id" element={<Insuranceregistration />} />
      <Route path="/request-form/fileattachment/:id" element={<FileAttachment />} />
      <Route path="/request-form/insuranceregistration-change/:id" element={<InsuranceregistrationChangePage />} />
      <Route path="/request-form/insuranceregistration-cancel/:id" element={<InsuranceregistrationCancelPage />} />
    </Route>

  </>
);

export default RequestFormController;