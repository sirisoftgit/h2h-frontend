import { Route } from "react-router-dom";
import Hometest from "../view/test/HomePage"

import InputNumPage from "../view/test/Input_num"
import TablePage from "../view/test/table";

const ErrorController = (
    <>
        <Route path="/test" element={<Hometest />} />
        <Route path="/input" element={<InputNumPage />} />
        <Route path="/table" element={<TablePage />} />
    </>
)

export default ErrorController;