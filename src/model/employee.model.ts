export interface IEmployee {
  employeeAccountCode: string;
  employeeRoleId: number;
  isDelete: boolean;
  role: {
    description: string;
    employeePosition: [
      {
        employee: [
          {
            branchCode: string;
            branchName: string;
            email: string;
            employeeCode: string;
            employeeId: number;
            employeePosition: string;
            employeePositionId: number;
            firstnameTh: string;
            fullnameEn: string;
            isDelete: boolean;
            jobCode: string;
            jobName: string;
            lastnameTh: string;
            orgBranchCode: string;
            orgProvinceOfficeCode: string;
            orgRegionCode: string;
            phoneNumber: string;
            prefixTh: string;
            provinceOfficeCode: string;
            provinceOfficeName: string;
            regionCode: string;
            regionName: string;
            wan: string;
          }
        ];
        employeePositionId: number;
        isDelete: boolean;
        name: string;
        role: string;
        roleId: number;
      }
    ];
    employeeRole: [
      {
        employeeAccountCode: string;
        employeeRoleId: number;
        isDelete: boolean;
        role: string;
        roleId: number;
      }
    ];
    isDelete: boolean;
    moduleAccessible: [
      {
        accessable: boolean;
        isDelete: boolean;
        module: {
          controller: [
            {
              controllerId: number;
              controllerName: string;
              isDelete: boolean;
              module: string;
              moduleId: number;
            }
          ];
          isDelete: boolean;
          menuItem: [
            {
              isDelete: boolean;
              menuCategory: {
                isDelete: boolean;
                mainCategoryId: number;
                menuCategoryId: number;
                menuCategoryName: string;
                menuItem: string[];
                parentMenuCategory: string;
                subMenuCategorys: string[];
              };
              menuCategoryId: number;
              menuItemId: number;
              menuItemName: string;
              module: string;
              moduleId: number;
            }
          ];
          moduleAccessible: string[];
          moduleId: number;
          name: string;
        };
        moduleAccessibleId: number;
        moduleId: number;
        role: string;
        roleId: number;
      }
    ];
    roleId: number;
    roleName: string;
  };
  roleId: number;
}

export interface IEmployeePayload {
  employeeAccountCode: string;
  employeeRoleId: number;
  roleId: number;
}
