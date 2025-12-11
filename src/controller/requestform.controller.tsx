import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import RequestFormList from "../view/request-form/list";
import Cancellation from "../view/request-form/cancellation";

const RequestFormController = (
  <>
    <Route element={<ProtectedRoute permissionCat={[3]} />}>
      <Route path="/request-form" element={<RequestFormList />} />
      <Route path="/cancellation" element={<Cancellation />} />
    </Route>
  </>
);

export default RequestFormController;