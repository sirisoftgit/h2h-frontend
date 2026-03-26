import { IEmployee } from "../../employee.model";
import { IBaacBranchMaster, ICountryMaster, IIdentificationDocumentType, IJuristicType, IPrefixMaster, IRentalAssetTypeMaster } from "../../master/masterdata.model";
import { IAssetItem, IAssetItemMachine } from "./assetitem.model";

export interface IRegistrationGetEditResponse {
  guaranteeOfficer?: string
  // loanContractDate?: string;
  assetName?:string
  loanContractNumber?: string;
  requestFormId?: number;
  createAt?: string;
  dateOfIssue?: string;
  branchId?: number;
  assetItem?: IAssetItem;
  collacteralOwnerInfos?: IPersonInfo[];
  debtorInfo?: IPersonInfo;
  statusId?: number;
  assignedRM1?: IEmployeeProps;
  assignedRm2?: number;
  witness1?: number;
  assignedRM2?: IEmployeeProps
  witness_1?: IEmployeeProps
  cbsLoanProductSubTypeId?: number;
  cbsLoanProductTypeId?: number;
  isEdit?: boolean;
  oldStatus?: number
  requestFormNumber?: number
  dbdContractnumber?: number
  statusName?: string
  dbdRejectReason?: string
  dbdRegistrationDate?: string
  rejectReason?: string
  fileName?:string
  channel?:string
}

export interface IRegistrationGetCancelResponse extends IRegistrationGetEditResponse {
  cancelRegistrationDate?: string
  cancelRegistrationReason?: string
}

export interface IRegistrationPayload {
  request: IRequest;
}

export interface IRequest {
  requestForm: IRequestForm;
}

export interface IRequestForm {
  requestFormId: number;
  branchId: number;
  createDate: string;
  loanContractDate: string;
  loanContractNumber: string;
  loanContractDocumentName?: string
  guaranteeOfficer?: string
  createAt?: string;
  dateOfIssue?: string;

  assetItem: IAssetItem;

  collacteralOwnerInfos: IPersonInfo[];
  debtorInfo: IPersonInfo;
  assignedRm2?: number;
  witness1?: number;
  rejectReason?: string
}

export interface IPersonInfo {
  cbsCustomerGroup?: string
  debtorId?: number;
  collateralOwnerInfoId?: number;
  cifNumber?: string;
  address?: IAddress;
  individualInfo?: IIndividualInfo;
  juristicInfo?: IJuristicInfo;
  personType?: IPersonType;
}

export interface IAddress {
  otherCreditorAddressId?: number;
  addressId?: number;
  addressNumber?: string;
  alley?: string;
  building?: string;
  districtId?: number;
  floor?: string;
  moo?: string;
  postalCode?: string;
  provinceId?: number;
  road?: string;
  roomNumber?: string;
  subDistrictId?: number;
  village?: string;
}

export interface IIndividualInfo {
  expiredDate?: Date
  individualId?: number;
  prefixEnId?: number;
  prefixThId?: number
  prefixMaster?: IPrefixMaster
  firstNameEn?: string;
  lastNameEn?: string;
  firstNameTh?: string;
  lastNameTh?: string;
  countryMaster?: ICountryMaster
  identificationDocumentId?: number;
  identificationDocumentValue?: string;
  identificationDocumentTypeMasterId?: number;
  identificationDocumentTypeMaster?: IIdentificationDocumentType
  identificationDocument?: IdentificationDocument
  group?: string;
  nationalityId?: number;
  phoneNumber?: string;
  email?: string;
}

export interface IdentificationDocument {
  identificationDocumentId?: number
  identificationDocumentTypeId?: number
  value?: string
  expiredDate?: string
  identificationDocumentTypeOtherValue?: string
  identificationDocumentType?: IIdentificationDocumentType

}

export interface IJuristicInfo {
  juristicId?: number;
  juristicNameTh?: string;
  juristicNameEn?: string;
  juristicTypeId?: number;
  juristicTypeOtherValue?: string;
  registrationNumber?: string;
  registeredCountryId?: number;
  phoneNumber?: string;
  email?: string;
  juristicSignatory?: IJuristicSignatory[];
  juristicType?: IJuristicType
}

export interface IPersonType {
  personTypeId?: number;
  dbdPersonTypeCode?: string;
  personTypeTh?: string;
  personTypeEn?: string;
}

export interface IMachineProps {
  value?: IAssetItemMachine[];
}

export interface ICreditProps {
  DebtorName?: string;
  guaranteeOfficer?: string;
  loanContractDate?: string;
  loanContractNumber?: string;
  creditLimit?: number;
  interestRate?: number;
  checked?: undefined;
  loanContractDocumentName?: string
}

export interface IAmountProps {
  DebtorName?: string;
}

export interface IJuristicSignatory {
  juristicSignatoryID: number
  signatoryName: string
  juristicInfoID: number
}

// export interface IinsuranceProps {
//   assignedRM2: string;
//   assignedRM1: string;
// }



export interface IRegistrationCreate {
  baacBranchMasterClass: IBaacBranchMaster[],
  rm2: IRm2Props[],
  rm1: IRm1Props[],
  machineDocumentType: []
  provinces: [],
  districts: [],
  shipDocumentTypeOption:[],
  subDistricts: [],
  countryClass: [],
  inventoryGoodTypes: [],
  inventoryGoodUnits: [],
  assetGroupInfo: [],
  juristic: [],
  contracts: []
  rentalAssetType: []
  rentalType:[]
  claimspecificDebtor: []
  identificationDocumentType: []
  chettleTypeOption:[]
  aircraftDocumentType:[]
  intellectualPropertyTypeOption:[]
  beastOfBurdenTypeOption: []
  carTypeOption: []
  carDocumentTypeOption:[]
  prefixs: []
  titleDeeds: []
  treeTypeOption: []
  propertyDocumentTypeOption: []
  propertyBuildingTypeOption: []
  depositAccountTypes:[]
  cbsLoanProductType:[]
}

export interface IEmployeeProps {
  employeeCode?: string
  employeeId?: number
  employeeName?: string
  firstnameTh?: string
  jobCode?: string
  jobName?: string
  lastnameTh?: string
  prefixTh?: string
}

export interface IinsuranceProps {
  assignedRm2?: number
  witness1?: number
  assignedRM2?: IEmployeeProps
  witness_1?: IEmployeeProps
  assignedRM1?: IEmployeeProps
  collacteralOwnerPartner?: string
}

export interface IRm1Props {
  employeeName?: string;
  employeeId?: number
  employeePosition: any
}
export interface IRm2Props {
  employeeName?: string;
  employeeId?: number 
  employeePosition: any
}

export interface IDbd {
  requestFormNumber?: number
  dbdCollateralContractNumber?: number
  statusName?: string
  dbdRejectReason?: string
  dbdRegisterationDate?: string
  dbdRequestFormNumber?: number
} 

export interface ILoanContract  {
  cbsLoanProductTypeId?: number
  loanContractNumber?: string
  loanAccountCloseDate?: string
  dbdCollateralContractNumber?: string
  dbdRegistrationDate?: string
} 

export interface ICbsLoanProductType  {
  // cbsLoanProductSubTypeMaster?: number
  cbsLoanProductTypeCode?: string
  cbsLoanProductTypeId?: number
  cbsLoanProductTypeName?: string
  productTypeName?: string
} 