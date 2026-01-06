import { Route } from "react-router-dom";

import ProtectedRoute from "../auth/protectroute";
import ErrorController from "./error.controller";
import SystemData from "../view/master/systemData/list";
import AddressData from "../view/master/addressData/list";
import CollateralData from "../view/master/collateralData/list";
import PersonalData from "../view/master/personalData/list";
import ReferenceData from "../view/master/referenceData/list";
import UserRoleList from "../view/setting/user/list";
import RoleList from "../view/setting/role/list";
import RoleForm from "../view/setting/role/form";
import CorporationData from "../view/master/corporationData/list";
import NotificationsList from "../view/setting/notifications/list";
import EmailForm from "../view/setting/notifications/formemail";
import InAppForm from "../view/setting/notifications/forminapp";


const MasterController = (
  <>
    <Route element={<ProtectedRoute permissionItem={[2]} />}>
      <Route path="/setting/role/form/:mode" element={<RoleForm />} />
      <Route path="/setting/role/form/:mode/:id" element={<RoleForm />} />
      <Route path="/setting/role/list" element={<RoleList />} />
    </Route>
    <Route element={<ProtectedRoute permissionItem={[1]} />}>
      <Route path="/setting/user/list" element={<UserRoleList />} />
    </Route>
    <Route element={<ProtectedRoute permissionItem={[52]} />}>
      <Route path="/setting/notifications/list" element={<NotificationsList />} />
      <Route path="/setting/notifications/editform/:id" element={<EmailForm />} />
      <Route path="/setting/notifications/inapp/:id" element={<InAppForm />} />
    </Route>

    <Route element={<ProtectedRoute permissionCat={[9]} />}>
      <Route path="/master/systemdata" element={<SystemData />} />
    </Route>
    <Route element={<ProtectedRoute permissionCat={[10]} />}>
      <Route path="/master/addressdata" element={<AddressData />} />
    </Route>
    <Route element={<ProtectedRoute permissionCat={[11]} />}>
      <Route path="/master/personaldata" element={<PersonalData />} />
    </Route>
    <Route element={<ProtectedRoute permissionCat={[12]} />}>
      <Route path="/master/corporationdata" element={<CorporationData />} />
    </Route>
    <Route element={<ProtectedRoute permissionCat={[13]} />}>
      <Route path="/master/collateraldata" element={<CollateralData />} />
    </Route>
    <Route element={<ProtectedRoute permissionCat={[14]} />}>
      <Route path="/master/referencedata" element={<ReferenceData />} />
    </Route>
  </>
);

export default MasterController;
