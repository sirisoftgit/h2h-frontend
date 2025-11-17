import { useEffect, useState } from "react";
import RolePanelRecursive from "./rolepanelrecursive.component";
import {
  IMenuCategory,
  IMenuCategoryView,
  IMenuItemView,
  IMenuItemPayload
} from "../../../model/menu.model";
import Layout from "../../../component/ui/layout.component";
import { Link, useParams } from "react-router-dom";
import { COLORS } from "../../../const/color.const";
import { IRoleData, IRolePayload } from "../../../model/role.model";
import InputText from "../../../component/ui/inputtext.component";
import { Button } from "../../../component/ui/button.component";
import RoleService from "../../../service/role.service";
import BaseForm from "../../../component/ui/baseform.component";
import LoadingPopup from "../../../component/ui/loading.component";

type Params = {
  mode?: string;
  id?: string;
};

const RoleForm: React.FC = () => {
  const { mode, id } = useParams<Params>();
  const [loading, setLoading] = useState(true);
  const [menuData, setMenuData] = useState<IMenuCategoryView[]>([]);
  const [roleData, setRoleData] = useState<IRoleData>({
    roleid: 0,
    rolename: "",
    description: "",
    isdelete: false,
    createby: 0,
    createdate: "",
    updateby: 0,
    updatedate: "",
    employeePosition: null,
    employeeRole: null,
    moduleAccessible: null,
  });

  useEffect(() => {
    RoleService.getAccessibleMenu()
      .then((res) => {
        console.log("Fetched menu data:", res);
        const convertCategory = (
          cat: IMenuCategory,
          level: number
        ): IMenuCategoryView => {
          console.log("this is cat: ", cat);
          let color = COLORS.SPECIAL.MINT_BREEZE;
          switch (level) {
            case 1:
              color = COLORS.SPECIAL.EMERALD_GREEN;
              break;
            case 2:
              color = COLORS.SPECIAL.MINT_BREEZE;
              break;
          }

          const converted: IMenuCategoryView = {
            ...cat,
            checkOpen: false,
            bgColor: color,
            isChecked: false,
            subMenuCategorys:
              cat.subMenuCategorys?.map((sub) =>
                convertCategory(sub, level + 1)
              ) ?? [],
            menuItem: cat.menuItem.map((item) => ({
              ...item,
              isChecked: false,
              bgColor: COLORS.BLACK[50],
            })),
          };

          // test sub
          // converted.subMenuCategorys?.push({
          //   checkOpen: false,
          //   bgColor: "",
          //   isChecked: false,
          //   subMenuCategorys: null,
          //   menuItem: [],
          //   menucategoryid: 0,
          //   menucategoryname: "",
          //   maincategoryid: 0,
          //   isdelete: false,
          //   createby: 0,
          //   createdate: "",
          //   updateby: 0,
          //   updatedate: "",
          //   parentMenuCategory: null,
          // });

          return converted;
        };

        const transformedData: IMenuCategoryView[] = res.map((cat) =>
          convertCategory(cat, 1)
        );
        setMenuData(transformedData);
      })
      .catch((err) => {
        console.error("Failed to fetch menu:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [mode, id]);

  const handleSave = () => {
    const payload: IRolePayload = {
      menuItems: [],
      role: roleData,
    };
    console.log("Role saved successfully:", payload);
    RoleService.postRole(payload)

      .then((res) => {})
      .catch((err) => {});
  };

  return (
    <div>
      <LoadingPopup open={loading} />
      <Layout header="เพิ่มบทบาท">
        {!loading && (
          <div>
            <div className="bg-white rounded-[20px] overflow-hidden p-5 mb-[50px] shadow-md space-y-4 ">
              <div className="flex gap-4">
                <BaseForm label="บทบาท">
                  <InputText
                    placeholder="Admin IT"
                    value={roleData?.rolename ?? ""}
                    onChange={(value: string) => {
                      setRoleData({ ...roleData, rolename: value });
                    }}
                  />
                </BaseForm>

                <BaseForm label="รายละเอียด">
                  <InputText
                    value={roleData?.description ?? ""}
                    onChange={(value: string) => {
                      setRoleData({ ...roleData, description: value });
                    }}
                  />
                </BaseForm>
              </div>
            </div>

            <div className="bg-white rounded rounded-[20px] overflow-hidden p-5 shadow-md">
              <h2>สิทธิ์การใช้งานระบบ</h2>
              <hr className="mb-2"></hr>
              <div className="flex items-center justify-between select-none px-4 py-3 relative">
                <div className="flex justify-center items-center absolute left-1/4 top-2/3 transform -translate-x-2/3 -translate-y-2/3">
                  <h2>Menu</h2>
                </div>
                <div className="flex justify-center items-center absolute left-2/3 top-2/3 transform -translate-x-2/3 -translate-y-2/3">
                  <h2>Accessible?</h2>
                </div>
              </div>
              {menuData.map((data, index) => {
                return (
                  <RolePanelRecursive
                    key={index}
                    data={data}
                    mode={mode}
                    onChange={(updated) => {
                      const newData = [...menuData];
                      newData[index] = updated;
                      setMenuData(newData);
                    }}
                  />
                );
              })}
              <div className="flex mt-6 space-x-4 ">
                <div className="ml-auto flex space-x-4 w-[150px] h-[30px]">
                  <Button text="ยกเลิก" bgColor="white" textColor="gray" />
                  <Button text="บันทึก" onClick={handleSave} />
                </div>
              </div>
            </div>
          </div>
        )}
      </Layout>
    </div>
  );
};

export default RoleForm;
