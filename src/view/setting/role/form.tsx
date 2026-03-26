import { useEffect, useState } from "react";
import RolePanelRecursive from "./rolepanelrecursive.component";
import {
  IMenuCategory,
  IMenuCategoryView,
  IMenuItemPayload,
} from "../../../model/menu.model";
import Layout from "../../../component/ui/layout.component";
import { useNavigate, useParams } from "react-router-dom";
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
import { useLoading } from "../../../component/ui/loading.component";

type Params = {
  mode?: string;
  id?: string;
};

const RoleForm: React.FC = () => {
  const { mode, id } = useParams<Params>();
  const [submited,setSubmited] = useState<boolean>(false)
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
  const [errorMessage, setErrorMessage] = useState<{roleName?:string,description?:string}>({
    roleName: undefined,
    description: undefined,
  });

  const navigate = useNavigate();
  const { success, error } = useToast();
  const { showLoading, hideLoading } = useLoading();

  useEffect(() => {

    const fetchData = () => {
      showLoading();

      RoleService.getAccessibleMenu()
        .then((res: IRoleGetEditResponse) => {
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
              checkOpen: mode === "add" ? true : false,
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
          const loadedMenu = menuList.map((cat) => convertCategory(cat, 1));
          setMenuData(loadedMenu);

          hideLoading();
          // ถ้า mode ไม่ใช่ add: ไปดึงข้อมูล role
          if (mode !== "add") {
            showLoading()
            RoleService.getRoleById(Number(id)).then(
              (res2: IRoleGetEditResponse) => {
                setRoleData(res2.role);

                const markCheckedMenuItems = (
                  menuData: IMenuCategoryView[],
                  role: IRoleData
                ): IMenuCategoryView[] => {
                  const updateCategory = (
                    category: IMenuCategoryView
                  ): IMenuCategoryView => {
                    const updatedMenuItems = category.menuItem.map((item) => {
                      const isChecked = role.menuItem?.some(
                        (roleItem) => roleItem.menuItemId === item.menuItemId
                      );
                      if(isChecked){
                        category.checkOpen = true
                      }
                      return { ...item, isChecked: isChecked ?? false };
                    });

                    const updatedSub =
                      category.subMenuCategorys?.map((sub) =>
                        updateCategory(sub)
                      ) ?? [];
                    category.subMenuCategorys?.forEach((sub)=>{
                      if(sub.checkOpen){category.checkOpen = true}
                    })

                    let categoryIsChecked:boolean
                    if(updatedMenuItems.length === 0) categoryIsChecked = false
                    else{
                      categoryIsChecked = true
                      updatedMenuItems.forEach(item=>{
                        if(!categoryIsChecked) return
                        if(item.isChecked === false) categoryIsChecked = false
                      })
                    }

                    let allSubChecked:boolean
                    if(updatedSub.length === 0) allSubChecked = false
                    else{
                      allSubChecked = true
                      updatedSub.forEach(sub=>{
                        if(!allSubChecked) return
                        if(sub.isChecked === false) allSubChecked = false
                      })
                    }

                    return {
                      ...category,
                      menuItem: updatedMenuItems,
                      subMenuCategorys: updatedSub,
                      isChecked: categoryIsChecked || allSubChecked,
                    };
                  };

                  return menuData.map((cat) => updateCategory(cat));
                };

                const updatedMenu = markCheckedMenuItems(loadedMenu, res2.role);
                setMenuData(updatedMenu);
                hideLoading();
              }
            ).catch(err=>{
              error({ title: err.error })
              hideLoading();
            })
          }
        })
        .catch((err) => {
          error({ title: err.error })
          hideLoading();
        })
        .finally(() => {
          
        });
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
            isHide: item.isHide,
            isToggle: item.isToggle
          });
        }
      });

      category.subMenuCategorys?.forEach((sub) => traverse(sub));
    };

    menuData.forEach((cat) => traverse(cat));

    return result;
  };

  const handleSave = () => {
    setSubmited(true)
    const checkedMenuItems = getCheckedMenuItems(menuData);

    //validate start
    if (!roleData) {
      //error({ title: "ไม่พบข้อมูลบทบาท" });
      return;
    }

    if (!roleData.roleName || roleData.roleName.trim() === "") {
      //error({ title: "กรุณากรอกชื่อบทบาท" });
      return;
    }

    // if (!roleData.description || roleData.description.trim() === "") {
    //   //error({ title: "กรุณากรอกรายละเอียด" });
    //   return;
    // }
    //validate end

    const payload: IRolePayload = {
      menuItems: checkedMenuItems,
      role: roleData,
    };

    if (mode === "add") {
      showLoading();
      RoleService.postRole(payload)
        .then(() => {
          success({
            title: "บันทึกข้อมูลสำเร็จ",
          });
          hideLoading()
          navigate("/setting/role/list");
        })
        .catch((err) => {
          error({ title: err.error });
          setErrorMessage(err.message)
          hideLoading()
        });
    } else {
      showLoading();

     
      RoleService.putRole(payload)
      .then(()=>{
        success({title: "แก้ไขสำเร็จ"})
        hideLoading()
        navigate("/setting/role/list");
      }).catch((err)=>{
        error({ title: err.error })
        setErrorMessage(err.message)
        hideLoading()
      })
    }
  };

  return (
    <div>
      <Layout header={mode === "add" ?"เพิ่มบทบาท":"แก้ไขบทบาท"}>
        <div>
          <div className="bg-white rounded-[20px] overflow-hidden p-5 mb-[50px] shadow-md space-y-4 ">
            <div className="flex gap-1">
              <div className="w-full">
                <BaseForm label="บทบาท" required>
                  <InputText
                    placeholder="บทบาท"
                    disabled={mode === "view"}
                    value={roleData?.roleName ?? ""}
                    onChange={(value: string) => {
                      setRoleData({ ...roleData, roleName: value });
                      if(errorMessage.roleName){
                        setErrorMessage({...errorMessage,roleName: undefined});
                      }
                    }}
                    required
                    submited={submited}
                    forceErrorMessage={errorMessage.roleName}
                  />
                </BaseForm>
              </div>
              <div className="w-full">
                <BaseForm label="รายละเอียด">
                  <InputText
                    placeholder="รายละเอียด"
                    value={roleData?.description ?? ""}
                    disabled={mode === "view"}
                    onChange={(value: string) => {
                      setRoleData({ ...roleData, description: value });
                      // if(errorMessage.description){
                      //   setErrorMessage({...errorMessage,description: undefined});
                      // }
                    }}
                    submited={submited}
                    forceErrorMessage={errorMessage.description}
                  />
                </BaseForm>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[20px] overflow-hidden p-5 shadow-md">
            <h2>สิทธิการใช้งานระบบ</h2>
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
                    className="p-[12px] text-[16px]"
                  />
                  <Button text="บันทึก"  className="p-[12px] text-[16px]" onClick={handleSave} />
                </div>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default RoleForm;
