import { Route } from "react-router-dom";
import Hometest from "../view/test/HomePage"

const ErrorController = (
    <>
        <Route path="/test" element={<Hometest />} />
    </>
)

export default ErrorController;