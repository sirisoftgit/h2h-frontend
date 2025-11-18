import { useEffect, useState } from "react";
import RolePanelRecursive from "./rolepanelrecursive.component";
import {
  IMenuCategory,
  IMenuCategoryView,
  IMenuItemView,
  IMenuItemPayload,
  IMenuItem,
} from "../../../model/menu.model";
import Layout from "../../../component/ui/layout.component";
import { Link, useNavigate, useParams } from "react-router-dom";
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
    employeePosition: null,
    employeeRole: null,
    moduleAccessible: null,
  });

  const navigate = useNavigate();

  useEffect(() => {
    let loadedMenu: IMenuCategoryView[] = [];
    RoleService.getAccessibleMenu()
      .then((res) => {
        // console.log("Fetched menu data:", res);
        const convertCategory = (
          cat: IMenuCategory,
          level: number
        ): IMenuCategoryView => {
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
        res.forEach((cat) => loadedMenu.push(convertCategory(cat, 1)));
        setMenuData([...loadedMenu]);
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

        if (mode !== "add") {
          console.log(mode);
          RoleService.getRoleById(Number(id))
            .then((role) => {
              console.log("Fetched role data:", role);
              setRoleData(role);

              console.log("role Item: ", role);
              console.log("MenuData: ", loadedMenu);

              const checkedMenuItems = (
                menuData: IMenuCategoryView[]
              ): IMenuItemView[] => {
                const result: IMenuItemView[] = [];
                const traverse = (category: IMenuCategoryView) => {
                  category.menuItem.forEach((item) => {
                    const isChecked = role.menuItem?.some(
                      (roleItem) => roleItem.menuitemid === item.menuitemid
                    );
                    if (isChecked) {
                      result.push({ ...item, isChecked: true });
                    }
                  });
                };
                menuData.forEach((cat) => traverse(cat));
                return result;
              };

              checkedMenuItems(loadedMenu);
              console.log("Checked Menu Items: ", checkedMenuItems);


            })
            .catch((err) => {
              console.error("Failed to fetch role data:", err);
            })
            .finally(() => {
              setLoading(false);
            });
        }
      });
  }, [mode, id]);

  const getCheckedMenuItems = (
    menuData: IMenuCategoryView[]
  ): IMenuItemPayload[] => {
    const result: IMenuItemPayload[] = [];

    const traverse = (category: IMenuCategoryView) => {
      category.menuItem.forEach((item) => {
        if (item.isChecked) {
          result.push({
            isdelete: item.isdelete,
            menuCategory: null,
            menucategoryid: item.menucategoryid,
            menuitemid: item.menuitemid,
            menuitemname: item.menuitemname,
            module: null,
            moduleid: item.moduleid,
          });
        }
      });

      category.subMenuCategorys?.forEach((sub) => traverse(sub));
    };

    menuData.forEach((cat) => traverse(cat));

    return result;
  };

  const handleSave = () => {
    const checkedMenuItems = getCheckedMenuItems(menuData);
    const payload: IRolePayload = {
      menuItems: checkedMenuItems,
      role: roleData,
    };
    console.log("Role saved successfully:", payload);
    RoleService.postRole(payload)

      .then((res) => {
        console.log(res);
        alert("บันทึกสำเร็จ");
        navigate("/master/role/list");
      })
      .catch((err) => {
        console.log(err);
      });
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
                    disabled={mode === "view"}  
                    value={roleData?.rolename ?? ""}
                    onChange={(value: string) => {
                      setRoleData({ ...roleData, rolename: value });
                    }}
                  />
                </BaseForm>

                <BaseForm label="รายละเอียด">
                  <InputText
                    value={roleData?.description ?? ""}
                    disabled={mode === "view"} 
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
                  <Button
                    text="ยกเลิก"
                    bgColor="white"
                    textColor="gray"
                    onClick={() => navigate(-1)}
                  />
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
