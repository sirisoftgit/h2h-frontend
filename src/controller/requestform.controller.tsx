import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import RequestFormList from "../view/request-form/list";
import RequestFormSearch from "../view/request-form/search";
import Cancellation from "../view/request-form/cancellation";
import Insuranceregistration from "../view/rm1-cancelcontract/insuranceregistration";
import { SearchBusinessGuaranteeContract } from "../view/rm1-cancelcontract/searchBusinessGuaranteeContract";

const RequestFormController = (
  <>
    <Route element={<ProtectedRoute permissionCat={[3]} />}>
      <Route path="/request-form" element={<RequestFormList />} />
      <Route path="/request-form/search-for-create" element={<RequestFormSearch />} />
      <Route path="/cancellation" element={<Cancellation />} />

      <Route path="/searchbusinessguaranteecontract" element={<SearchBusinessGuaranteeContract />} />
      <Route path="/insuranceregistration" element={<Insuranceregistration />} />
    </Route>
  </>
);

export default RequestFormController;