import React, { useEffect, useRef, useState } from "react";
import Layout from "../../../component/ui/layout.component";
import Panel from "../../../component/ui/panel.component";
import { EmployeeRoleList } from "./employeerole.component";
import { PosittionRoleList } from "./posittionrole.component";

const UserAndEmployeeRoleMappingList: React.FC = () => {
  return (
    <div>
      <Layout header="การจัดการผู้ใช้งาน">
        <div className="space-y-8">
          <Panel header="จัดการผู้ใช้งานและบทบาท">
            <EmployeeRoleList />
          </Panel>

          <Panel header="จัดการตำแหน่งและบทบาท">
            <PosittionRoleList />
          </Panel>
        </div>
      </Layout>
    </div>
  );
};

export default UserAndEmployeeRoleMappingList;
