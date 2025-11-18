import { Route } from "react-router-dom";
import RoleForm from "../view/master/role/form";
import ProtectedRoute from "../auth/protectroute";
import RoleList from "../view/master/role/list";
import UserRoleList from "../view/master/user/list";
import ErrorController from "./error.controller";


const MasterController = (
  <>
    <Route element={<ProtectedRoute />}>
      <Route path="/master/role/form/:mode" element={<RoleForm />} />
      <Route path="/master/role/form/:mode/:id" element={<RoleForm />} />
      <Route path="/master/role/list" element={<RoleList/>} />
      <Route path="/master/user/list" element={<UserRoleList/>} />
      {ErrorController}
    </Route>
  </>
);

export default MasterController;
