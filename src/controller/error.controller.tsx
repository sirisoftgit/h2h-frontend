import { Route } from "react-router-dom";
import Error404 from "../view/error/404";
import Error403 from "../view/error/403";
import ProtectedRoute from "../auth/protectroute";

const ErrorController = (
    <>
        <Route element={<ProtectedRoute />}>
            <Route path="/403" element={<Error403 />} />
            <Route path="*" element={<Error404 />} />
        </Route>
    </>
)

export default ErrorController;