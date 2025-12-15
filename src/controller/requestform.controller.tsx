import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import RequestFormList from "../view/request-form/list";
import RequestFormSearch from "../view/request-form/search";
import Cancellation from "../view/request-form/cancellation";
import Insuranceregistration from "../view/request-form/businesssecurityagreement/list";
import { SearchBusinessGuaranteeContract } from "../view/rm1-cancelcontract/searchBusinessGuaranteeContract";
import FileAttachment from "../view/request-form/fileattachment/fileattachment";
import GuaranteeAgreement from "../view/request-form/guaranteeagreement/list";

const RequestFormController = (
  <>
    <Route element={<ProtectedRoute permissionCat={[3]} />}>
      <Route path="/request-form" element={<RequestFormList />} />
      <Route path="/request-form/search-for-create" element={<RequestFormSearch />} />
      <Route path="/cancellation" element={<Cancellation />} />

      <Route path="/searchbusinessguaranteecontract" element={<SearchBusinessGuaranteeContract />} />
      <Route path="/request-form/insuranceregistration/:mode" element={<Insuranceregistration />} />
      <Route path="/request-form/insuranceregistration/:mode/:id" element={<Insuranceregistration />} />

      <Route path="/request-form/guaranteeagreement" element={<GuaranteeAgreement />} />

      <Route path="/request-form/fileattachment/:mode/:id" element={<FileAttachment />} />
      
    </Route>
      
  </>
);

export default RequestFormController;