import { Route } from "react-router-dom";
import ProtectedRoute from "../auth/protectroute";
import ReportRequestTypeCBSProduct from "../view/report/report-requesttype-cbsproduct";
import ReportDebtorAccount from "../view/report/report-debtoraccount";
import ReportRequestStatus from "../view/report/report-requeststatus";
import ReportStatistic from "../view/report/report-statistic";
import ReportUnregisteredLoanContract from "../view/report/report-unregistered-loan-contract";

const ReportController = (
  <>
    <Route element={<ProtectedRoute />}>
      <Route path="/report/report-requesttype-cbsproduct" element={<ReportRequestTypeCBSProduct />} />
      <Route path="/report/report-debtoraccount" element={<ReportDebtorAccount />} />
      <Route path="/report/report-requeststatus" element={<ReportRequestStatus />} />
      <Route path="/report/report-statistic" element={<ReportStatistic />} />
       <Route path="/report/report-unregistered-loan-contract" element={<ReportUnregisteredLoanContract />} />
    </Route>
  </>
);

export default ReportController;