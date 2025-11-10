import { Route } from "react-router-dom";
import Homepage from "../view/test/HomePage"

import InputNumPage from "../view/test/Input_num"
import TablePage from "../view/test/table";
import RoleForm from "../view/test/Form";

const TestController = (
    <>
        <Route path="/test" element={<Homepage />} />
        <Route path="/input" element={<InputNumPage />} />
        <Route path="/table" element={<TablePage />} />
        <Route path="/roleform" element={<RoleForm />} />
    </>
)

export default TestController;