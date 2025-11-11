import { Route } from "react-router-dom";
import Homepage from "../view/test/HomePage";

import InputNumPage from "../view/test/Input_num";
import TablePage from "../view/test/table";
import RoleForm from "../view/master/role/form";
import ProtectedRoute from "../auth/protectroute";

const TestController = (
  <>
    <Route element={<ProtectedRoute />}>
      <Route path="/test/:mode" element={<Homepage />} />
      <Route path="/input" element={<InputNumPage />} />
      <Route path="/table" element={<TablePage />} />
      <Route path="/master/role/list" element={<RoleForm />} />
    </Route>
  </>
);

export default TestController;
