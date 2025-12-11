import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import RequestFormList from "../view/request-form/list";
import RequestFormSearch from "../view/request-form/search";

const RequestFormController = (
  <>
    <Route element={<ProtectedRoute permissionCat={[3]} />}>
      <Route path="/request-form" element={<RequestFormList />} />
      <Route path="/request-form/search-for-create" element={<RequestFormSearch />} />
    </Route>
  </>
);

export default RequestFormController;