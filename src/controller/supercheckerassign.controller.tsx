import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import SuperCheckerAssignTask from "../view/super-checker-assign/list";

const SuperCheckerAssignController = (
  <>
    <Route element={<ProtectedRoute permissionCat={[3]} />}>
        <Route path="/super-checker-assign" element={<SuperCheckerAssignTask />} />
    </Route>
  </>
);

export default SuperCheckerAssignController;