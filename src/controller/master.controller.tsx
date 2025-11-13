import { Route } from "react-router-dom";
import RoleForm from "../view/master/role/form";
import ProtectedRoute from "../auth/protectroute";


const TestController = (
  <>
    <Route element={<ProtectedRoute />}>
      <Route path="/master/role/list" element={<RoleForm />} />
    </Route>
  </>
);

export default TestController;
