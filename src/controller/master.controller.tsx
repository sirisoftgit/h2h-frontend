import { Route } from "react-router-dom";
import RoleForm from "../view/master/role/form";
import ProtectedRoute from "../auth/protectroute";
import RoleList from "../view/master/role/list";
import UserRoleList from "../view/master/user/list";
import ErrorController from "./error.controller";
import SystemData from "../view/master/systemData/list";

import AddressData from "../view/master/addressData/list";
import CorporationData from "../view/master/corporationData/list";
import CollateralData from "../view/master/collateralData/list";
import PersonalData from "../view/master/personalData/list";
import ReferenceData from "../view/master/referenceData/list";

const MasterController = (
  <>
    <Route element={<ProtectedRoute />}>
      <Route path="/master/role/form/:mode" element={<RoleForm />} />
      <Route path="/master/role/form/:mode/:id" element={<RoleForm />} />
      <Route path="/master/role/list" element={<RoleList/>} />
      <Route path="/master/user/list" element={<UserRoleList/>} />
      <Route path="/master/systemdata" element={<SystemData />} />

      <Route path="/master/addressdata" element={<AddressData />} />
      <Route path="/master/corporationdata" element={<CorporationData />} />
      <Route path="/master/collateraldata" element={<CollateralData />} />
      <Route path="/master/personaldata" element={<PersonalData />} />
      <Route path="/master/referencedata" element={<ReferenceData />} />
      {ErrorController}
    </Route>
  </>
);

export default MasterController;
