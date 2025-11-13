import { Route } from "react-router-dom";
import RoleForm from "../view/master/role/form";
import ProtectedRoute from "../auth/protectroute";
import RoleList from "../view/master/role/list"

const MasterController = (
  <>
    <Route element={<ProtectedRoute />}>
      <Route path="/master/role/form/:mode" element={<RoleForm />} />
      <Route path="/master/role/form/:mode/:id" element={<RoleForm />} />
      <Route path="/master/role/list" element={<RoleList/>} />
    </Route>
  </>
);

export default MasterController;
