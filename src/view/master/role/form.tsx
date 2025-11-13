import { useEffect, useState } from "react";
import RolePanelRecursive from "./rolepanelrecursive";
import {
  IMenuCategory,
  IMenuCategoryView,
  IMenuItemView,
} from "../../../model/menu.model";
import Layout from "../../../component/ui/layout.component";

export default function RoleForm() {
  // const a: MenuCategoryView = {
  //   checkOpen: false,
  //   bgColor: "",
  //   isChecked: false,
  //   subMenuCategorys: null,
  //   menuItem: [],
  //   menuCategoryID: 0,
  //   name: "",
  //   mainCategoryID: 0,
  //   isDelete: false,
  //   createBy: 0,
  //   createDate: "",
  //   updateBy: 0,
  //   updateDate: "",
  //   parentMenuCategory: null,
  // };
  const [menuData, setMenuData] = useState<IMenuCategoryView[]>([]);

  useEffect(() => {
    const a: IMenuCategory[] = [
      {
        menuCategoryID: 0,
        name: "",
        mainCategoryID: 0,
        isDelete: false,
        createBy: 0,
        createDate: "",
        updateBy: 0,
        updateDate: "",
        parentMenuCategory: null,
        subMenuCategorys: [
          {
            menuCategoryID: 0,
            name: "",
            mainCategoryID: 0,
            isDelete: false,
            createBy: 0,
            createDate: "",
            updateBy: 0,
            updateDate: "",
            parentMenuCategory: null,
            subMenuCategorys: null,
            menuItem: [
              {
                menuItemID: 0,
                moduleID: 0,
                name: "",
                menuCategoryID: 0,
                isDelete: false,
                createBy: 0,
                createDate: "",
                updateBy: 0,
                updateDate: "",
                menuCategory: null,
                module: null,
              },
              {
                menuItemID: 0,
                moduleID: 0,
                name: "",
                menuCategoryID: 0,
                isDelete: false,
                createBy: 0,
                createDate: "",
                updateBy: 0,
                updateDate: "",
                menuCategory: null,
                module: null,
              },
            ],
          },
          {
            menuCategoryID: 0,
            name: "",
            mainCategoryID: 0,
            isDelete: false,
            createBy: 0,
            createDate: "",
            updateBy: 0,
            updateDate: "",
            parentMenuCategory: null,
            subMenuCategorys: null,
            menuItem: [
              {
                menuItemID: 0,
                moduleID: 0,
                name: "",
                menuCategoryID: 0,
                isDelete: false,
                createBy: 0,
                createDate: "",
                updateBy: 0,
                updateDate: "",
                menuCategory: null,
                module: null,
              },
              {
                menuItemID: 0,
                moduleID: 0,
                name: "",
                menuCategoryID: 0,
                isDelete: false,
                createBy: 0,
                createDate: "",
                updateBy: 0,
                updateDate: "",
                menuCategory: null,
                module: null,
              },
            ],
          },
        ],
        menuItem: [],
      },
      {
        menuCategoryID: 0,
        name: "",
        mainCategoryID: 0,
        isDelete: false,
        createBy: 0,
        createDate: "",
        updateBy: 0,
        updateDate: "",
        parentMenuCategory: null,
        subMenuCategorys: null,
        menuItem: [
          {
            menuItemID: 0,
            moduleID: 0,
            name: "",
            menuCategoryID: 0,
            isDelete: false,
            createBy: 0,
            createDate: "",
            updateBy: 0,
            updateDate: "",
            menuCategory: null,
            module: null,
          },
          {
            menuItemID: 0,
            moduleID: 0,
            name: "",
            menuCategoryID: 0,
            isDelete: false,
            createBy: 0,
            createDate: "",
            updateBy: 0,
            updateDate: "",
            menuCategory: null,
            module: null,
          },
        ],
      },
    ];

    const dataTransform: IMenuCategoryView[] = [];
    const convertCategory = (cat: IMenuCategory, level: number) => {
      const currentLevel = level;
      let color = "#111111";
      switch (currentLevel) {
        case 1:
          color = "#009640";
          break;
        case 2:
          color = "#ECFEF9";
          break;
      }
      const converted: IMenuCategoryView = {
        checkOpen: false,
        bgColor: color,
        isChecked: false,
        subMenuCategorys: [],
        menuItem: [],
        menuCategoryID: cat.menuCategoryID,
        name: cat.name,
        mainCategoryID: cat.mainCategoryID,
        isDelete: cat.isDelete,
        createBy: cat.createBy,
        createDate: cat.createDate,
        updateBy: cat.updateBy,
        updateDate: cat.updateDate,
        parentMenuCategory: null,
      };

      if (cat.subMenuCategorys) {
        cat.subMenuCategorys.forEach((sub) => {
          converted.subMenuCategorys?.push(convertCategory(sub, level + 1));
        });
      }
      if (cat.menuItem) {
        cat.menuItem.forEach((item) => {
          const convertedItem: IMenuItemView = {
            isChecked: false,
            bgColor: "",
            menuItemID: item.menuItemID,
            moduleID: item.moduleID,
            name: item.name,
            menuCategoryID: item.menuCategoryID,
            isDelete: item.isDelete,
            createBy: item.createBy,
            createDate: item.createDate,
            updateBy: item.updateBy,
            updateDate: item.updateDate,
            menuCategory: null,
            module: null,
          };
          converted.menuItem.push(convertedItem);
        });
      }

      return converted;
    };

    a.forEach((cat) => {
      dataTransform.push(convertCategory(cat, 1));
    });

    console.log(dataTransform);
    setMenuData(dataTransform);
  }, []);

  return (
    <Layout header="สิทธิ์การใช้งานระบบ">
      {menuData.map((data, index) => {
        return (
          <>
            <RolePanelRecursive
              key={index}
              data={data}
              onChange={(updated) => {
                const newData = [...menuData];
                newData[index] = updated;
                setMenuData(newData);
              }}
            />
          </>
        );
      })}
    </Layout>
  );
}
