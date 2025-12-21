import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";

const SuperCheckerAssignController = (
  <>
    <Route element={<ProtectedRoute permissionCat={[3]} />}>

    </Route>
  </>
);

export default SuperCheckerAssignController;