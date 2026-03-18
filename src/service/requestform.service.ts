import { IPaggingSearch, IResPagging } from "../model/common.model";
import { IAssigneeGroup, IListTeam, IMakerCheckerDropdown, IRequestFormDashboard, IRequestFormList, ITeam, ITeamUpdate, IUpdateTeam } from "../model/request-form/dashboard.model";
import { IEmployeeProps, IRegistrationCreate } from "../model/request-form/insuranceregistration/insuranceregistration";
import {
  IAssetItemForCreate,
  IDataForCreate,
  IRequestFormSearchResult,
} from "../model/request-form/search.model";
import { api } from "./http.service";
import { IRegistrationGetEditResponse, IRegistrationPayload } from "../model/request-form/insuranceregistration/insuranceregistration";
import { IRegistrationGetEditChangeResponse, IRegistrationPayloadForChange } from "../model/request-form/change/formchange.model";
import { IEmployee } from "../model/employee.model";

const RequestFormService = {
  async searchAssetByLoanContractNo(
    loanContractNo: string
  ): Promise<IRequestFormSearchResult[]> {
    return api.get(`/api/registration/search-loan-contract/${loanContractNo}`);
  },

  async registration(payload: IRequestFormSearchResult[]): Promise<{ requestFormId: string | null }> {
    return api.post(`/api/registration/new`, payload);
  },

  async registrationChange(
    id: number,
  ): Promise<{ requestFormId: string | null }> {
    return api.post(`/api/registration/change/${id}`);
  },

  async registrationCancel(
    id: number,
  ): Promise<{ requestFormId: string | null }> {
    return api.post(`/api/registration/cancel/${id}`);
  },

  //search for change or cancel
  async searchAssetByNo(
    requestFormNumber: string
  ): Promise<IResPagging<IDataForCreate>> {
    return api.get(`/api/registration/search/${requestFormNumber}`);
  },

  //dashboard
  async dashboardOption(): Promise<IRequestFormDashboard> {
    return api.get(`/api/registration/filter-option`);
  },

  async dashboardSearch(paging: IPaggingSearch): Promise<IResPagging<IRequestFormList>> {
    return api.post(`/api/registration/getsome`, { ...paging });
  },

  //dashboard
  async dashboardMCOption(): Promise<IRequestFormDashboard> {
    return api.get(`/api/registration/filter-option-checker`);
  },

  async dashboardSCSearch(paging: IPaggingSearch): Promise<IResPagging<IRequestFormList>> {
    return api.post(`/api/task-assignment/getsome`, { ...paging });
  },

  async dashboardMCSearch(paging: IPaggingSearch): Promise<IResPagging<IRequestFormList>> {
    return api.post(`/api/registration/getsomechecker`, { ...paging });
  },

  // async getRegistrationCreate(id: number): Promise<IRegistrationCreate> {
  //   return api.get(`/api/registration/create/${id}`,)
  // },
  // async getRegistrationCreate(
  //   id: number,
  // ): Promise<IRegistrationCreate> {
  //   return api.get(`/api/registration/create?assetTypeId=${id}`);
  // },

  async getRegistrationCreate(
    id?: number,
    provinceId?: number,
    districtId?: number, mode?: string): Promise<IRegistrationCreate> {

    if (id != null) {
      return api.get(`/api/registration/create?assetTypeId=${id}${mode ? `&mode=${mode}` : ""}`);
    }
    if (provinceId != null) {
      return api.get(`/api/registration/create?provinceId=${provinceId}${mode ? `&mode=${mode}` : ""}`);
    }
    if (districtId != null) {
      return api.get(`/api/registration/create?districtId=${districtId}${mode ? `&mode=${mode}` : ""}`);
    }

    return api.get(`/api/registration/create?assetTypeId=${id}${mode ? `&mode=${mode}` : ""}`);
  },

  async getRegistrationById(id: number): Promise<IRegistrationGetEditResponse> {
    return api.get(`/api/registration/edit/${id}`,)
  },
  async getExternalRegistrationById(id: number): Promise<IRegistrationGetEditResponse> {
    return api.get(`/api/registration/get-external-request-form/${id}`,)
  },

  async getRegistrationChangeById(id: number): Promise<IRegistrationGetEditChangeResponse> {
    return api.get(`/api/registration/change/edit/${id}`,)
  },

  async putRegistrationMode(mode: "save" | "draft" | "cancel" | "reject", payload: IRegistrationPayload): Promise<IRegistrationPayload> {
    return api.put(`/api/registration/new?mode=${mode}`, payload);
  },

  async putRegistrationModeChange(mode: "save" | "draft" | "cancel" | "reject", payload: IRegistrationPayloadForChange): Promise<IRegistrationGetEditChangeResponse> {
    return api.put(`/api/registration/change?mode=${mode}`, payload)
  },

  async putRegistrationModeCancel(mode: "save" | "draft" | "cancel" | "reject", payload: any): Promise<unknown> {
    return api.put(`/api/registration/cancel?mode=${mode}`, payload)
  },

  //superchecker assign maker checker call dropdown
  async getMakerCheckerDropdown(): Promise<{
    maker: IEmployeeProps[],
    checker: IEmployeeProps[]
  }> {
    return api.get(`/api/task-assignment/dropdown`);
  },

  async getSomeTeam(pagging: IPaggingSearch): Promise<IListTeam[]> {
    return api.post(`/api/task-assignment/team/getsome`, pagging);
  },

  async getTeamMakerCheckerDropdown(payload: IMakerCheckerDropdown): Promise<
    IMakerCheckerDropdown
  > {
    return api.post(`/api/task-assignment/team/get-dropdown`, payload);
  },

  async postTeam(payload: ITeam): Promise<ITeam> {
    return api.post(`/api/task-assignment/team`, payload);
  },

  async putTeam(payload: ITeamUpdate): Promise<ITeamUpdate> {
    return api.put(`/api/task-assignment/team`, payload);
  },

  async Workload(payload: IUpdateTeam[]): Promise<IUpdateTeam[]> {
    return api.post(`/api/task-assignment/workload`, payload);
  },

  async DeleteTeam(id: number | string): Promise<unknown> {
    return api.delete("/api/task-assignment/team/" + id);
  },

  async GetEditTeam(id: number | string): Promise<IAssigneeGroup> {
    return api.get("/api/task-assignment/getedit/" + id);
  },

  async GetTeamWithWorkload(): Promise<IListTeam[]> {
    return api.get("/api/task-assignment/getworkloadallocation");
  },

  async assignTask(payload: IRequestFormList[]): Promise<unknown> {
    return api.post(`/api/task-assignment`, payload);
  },

  async dashboardSuperCheckerSearch(paging: IPaggingSearch): Promise<IResPagging<IRequestFormList>> {
    return api.post(`/api/task-assignment/getsome`, { ...paging });
  },

  async externalRequestForm(
    id: number,
  ): Promise<any> {
    return api.put(`/api/registration/external-request-form/${id}`);
  },
};
export default RequestFormService;
