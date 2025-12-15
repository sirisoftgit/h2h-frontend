export interface IRegistrationGetEditResponse {
  loanContractDate: string;
  loanContractNumber: string;
  requestFormId: number;
  createDate: string;
  branchId: number;
  assetItem: {};
  collacteralOwnerInfo: {};
  debtorInfo: {};
}

export interface IAddress {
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
  individualId?: number;
  prefixThId?: number;
  firstNameTh?: string;
  lastNameTh?: string;
  identificationDocumentId?: number;
  nationalityId?: number;
  phoneNumber?: string;
  email?: string;
}

export interface IJuristicInfo {
  juristicId?: number;
  juristicNameTh?: string;
  juristicNameEn?: string;
  juristicType?: number;
  juristicTypeOtherValue?: string;
  registrationNumber?: string;
  registeredCountryId?: number;
  phoneNumber?: string;
  email?: string;
}

export interface IPersonType {
  personTypeId?: number;
  dbdPersonTypeCode?: string;
  personTypeTh?: string;
  personTypeEn?: string;
}
