import { Route } from "react-router-dom";
import Error404 from "../view/error/404";
import Error403 from "../view/error/403";

const ErrorController = (
    <>
        <Route path="/403" element={<Error403 />} />
        <Route path="*" element={<Error404 />} />
    </>
)

export default ErrorController;