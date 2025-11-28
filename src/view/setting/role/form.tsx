import { useEffect, useState } from "react";
import RolePanelRecursive from "./rolepanelrecursive.component";
import {
  IMenuCategory,
  IMenuCategoryView,
  IMenuItemView,
  IMenuItemPayload,
} from "../../../model/menu.model";
import Layout from "../../../component/ui/layout.component";
import { Link, useNavigate, useParams } from "react-router-dom";
import { COLORS } from "../../../const/color.const";
import {
  IRoleData,
  IRoleGetEditResponse,
  IRolePayload,
} from "../../../model/role.model";
import InputText from "../../../component/ui/inputtext.component";
import { Button } from "../../../component/ui/button.component";
import RoleService from "../../../service/role.service";
import BaseForm from "../../../component/ui/baseform.component";
import { useToast } from "../../../component/ui/toastnotify.component";

type Params = {
  mode?: string;
  id?: string;
};

const RoleForm: React.FC = () => {
  const { mode, id } = useParams<Params>();
  const [loading, setLoading] = useState(true);
  const [menuData, setMenuData] = useState<IMenuCategoryView[]>([]);
  const [roleData, setRoleData] = useState<IRoleData>({
    roleId: 0,
    roleName: "",
    description: "",
    isDelete: false,
    employeePosition: null,
    employeeRole: null,
    moduleAccessible: null,
    menuItem: [],
  });

  const navigate = useNavigate();
  const { success, error } = useToast();

  useEffect(() => {
    let loadedMenu: IMenuCategoryView[] = [];

    const fetchData = async () => {
      setLoading(true);

      try {
        const res: IRoleGetEditResponse = await RoleService.getAccessibleMenu();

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

          return {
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
        };
        const menuList = res.menuCategorys ?? [];
        loadedMenu = menuList.map((cat) => convertCategory(cat, 1));
        setMenuData(loadedMenu);

        console.log("loadedMenu:", loadedMenu);

        if (mode !== "add") {
          try {
            const res: IRoleGetEditResponse = await RoleService.getRoleById(
              Number(id)
            );
            setRoleData(res.role);
            console.log("Role Data:", res.role);

            const markCheckedMenuItems = (
              menuData: IMenuCategoryView[],
              role: IRoleData
            ): IMenuCategoryView[] => {
              const updatedMenuData: IMenuCategoryView[] = [];

              console.log("updatedMenuData:", updatedMenuData);

              const updateCategory = (
                category: IMenuCategoryView
              ): IMenuCategoryView => {
                const updatedMenuItems: IMenuItemView[] = [];
                category.menuItem.forEach((item) => {
                  const isChecked = role.menuItem?.some(
                    (roleItem) => roleItem.menuItemId === item.menuItemId
                  );

                  updatedMenuItems.push({
                    ...item,
                    isChecked: isChecked ?? false,
                  });
                });

                const updatedSub: IMenuCategoryView[] = [];
                category.subMenuCategorys?.forEach((sub) => {
                  updatedSub.push(updateCategory(sub));
                });

                const categoryIsChecked =
                  updatedMenuItems.length > 0
                    ? updatedMenuItems.every((item) => item.isChecked)
                    : false;

                const allSubChecked =
                  updatedSub.length > 0
                    ? updatedSub.every((sub) => sub.isChecked)
                    : true;
                return {
                  ...category,
                  menuItem: updatedMenuItems,
                  subMenuCategorys: updatedSub,
                  isChecked: categoryIsChecked && allSubChecked,
                };
              };

              menuData.forEach((cat) => {
                updatedMenuData.push(updateCategory(cat));
              });

              return updatedMenuData;
            };

            const updatedMenu = markCheckedMenuItems(loadedMenu, res.role);
            console.log("Updated Menu:", updatedMenu);
            setMenuData(updatedMenu);
          } catch (err) {
            console.error("Failed to fetch role data:", err);
          }
        }
      } catch (err) {
        console.error("Failed to fetch menu:", err);
      }

      setLoading(false);
    };

    fetchData();
  }, [mode, id]);

  const getCheckedMenuItems = (
    menuData: IMenuCategoryView[]
  ): IMenuItemPayload[] => {
    const result: IMenuItemPayload[] = [];

    const traverse = (category: IMenuCategoryView) => {
      category.menuItem.forEach((item) => {
        if (item.isChecked) {
          result.push({
            isDelete: item.isDelete,
            menuCategory: null,
            menuCategoryId: item.menuCategoryId,
            menuItemId: item.menuItemId,
            menuItemName: item.menuItemName,
            module: null,
            moduleId: item.moduleId,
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
      role: roleData, // roleData.roleId จะมีค่าเฉพาะตอนแก้ไข
    };

    console.log("Payload to save:", payload);

    RoleService.postRole(payload)
      .then((res) => {
        success({ title: mode === "edit" ? "แก้ไขสำเร็จ" : "บันทึกสำเร็จ" });
        navigate("/setting/role/list");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <Layout header="เพิ่มบทบาท">
        {!loading && (
          <div>
            <div className="bg-white rounded-[20px] overflow-hidden p-5 mb-[50px] shadow-md space-y-4 ">
              <div className="flex gap-1">
                <div className="w-full">
                  <BaseForm label="บทบาท">
                    <InputText
                      placeholder="Admin IT"
                      disabled={mode === "view"}
                      value={roleData?.roleName ?? ""}
                      onChange={(value: string) => {
                        setRoleData({ ...roleData, roleName: value });
                      }}
                    />
                  </BaseForm>
                </div>
                <div className="w-full">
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
            </div>

            <div className="bg-white rounded rounded-[20px] overflow-hidden p-5 shadow-md">
              <h2>สิทธิ์การใช้งานระบบ</h2>
              <hr className="mb-2"></hr>
              <div className="flex items-center justify-between select-none px-4 py-3 relative mb-2">
                <div className="flex justify-center items-center absolute">
                  <h2>Menu</h2>
                </div>
                <div className="flex justify-center items-center absolute left-2/3 top-2/3 transform -translate-x-2/3 -translate-y-2/3">
                  <h2>Accessible?</h2>
                </div>
              </div>
              {menuData.map((data, index) => {
                return (
                  <RolePanelRecursive
                    key={data.menuCategoryId || index}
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
                {mode === "view" ? (
                  <div className="ml-auto w-[110px] h-[40px]">
                    <Button
                      text="ย้อนกลับ"
                      bgColor={`${COLORS.BLACK[500]}`}
                      textColor="white"
                      onClick={() => navigate(-1)}
                    />
                  </div>
                ) : (
                  <div className="ml-auto flex space-x-4 w-[190px] h-[40px]">
                    <Button
                      text="ย้อนกลับ"
                      bgColor={`${COLORS.BLACK[500]}`}
                      textColor="white"
                      onClick={() => navigate(-1)}
                    />
                    <Button text="บันทึก" onClick={handleSave} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </Layout>
    </div>
  );
};

export default RoleForm;
