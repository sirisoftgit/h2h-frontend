import { Route } from "react-router-dom";
import Hometest from "../view/test/HomePage"

import InputNumPage from "../view/test/Input_num"

const ErrorController = (
    <>
        <Route path="/test" element={<Hometest />} />
        <Route path="/InputNumber" element={<InputNumPage />} />
    </>
)

export default ErrorController;