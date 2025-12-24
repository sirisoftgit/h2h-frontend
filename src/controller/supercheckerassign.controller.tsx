import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import SuperCheckerAssignTask from "../view/super-checker-assign/list";
import RequestFormListForMakerChecker from "../view/super-checker-assign/listformakerchecker";

const SuperCheckerAssignController = (
  <>
    <Route element={<ProtectedRoute permissionCat={[3]} />}>
      <Route path="/super-checker-assign" element={<SuperCheckerAssignTask />} />
    </Route>
    <Route element={<ProtectedRoute permissionCat={[4]} />}>
      <Route path="/maker-checker-task" element={<RequestFormListForMakerChecker />} />
    </Route>
  </>
);

export default SuperCheckerAssignController;