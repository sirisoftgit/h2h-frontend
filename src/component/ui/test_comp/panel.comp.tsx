import { useParams } from "react-router-dom";
import { MenuCategory } from "../../../model/menu.model";

import { useEffect, useState } from "react";
import SubDocForm from "./sub-doc-form";

type Params = {
  mode?: string;
  id?: string;
};

interface PanelProps {
  text?: string;
  content?: React.ReactNode;
  isChecked?: boolean;
  bgColor?: string;
  borderColor?: string;
  focusColor?: string;
  contentBgColor?: string;
  contentTextColor?: string;
  defaultOpen?: boolean;
  onCheckChange?: (panelName: string, value: boolean) => void;
}

const Panel: React.FC<PanelProps> = ({
  text,
  content,
  isChecked = false,
  bgColor = "white",
  borderColor = "black.300",
  focusColor = "black.500",
  contentBgColor = "white",
  contentTextColor = "black.500",
  defaultOpen = false,
  onCheckChange,
}) => {
  const { mode, id } = useParams<Params>();
  const [DocData, setDocData] = useState<MenuCategory>({
    id: 1,
    name: "แม่",
    isChecked: false,
    menuCategories: [
      {
        id: 2,
        name: "1",
        isChecked: false,
        menuCategories: [
          {
            id: 3,
            name: "1.1",
            isChecked: false,
            menuCategories: [],
            menuItems: [
              {
                id: 4,
                name: "1.1.1",
                moduleId: 1,
                menuCategoryId: 2,
                isChecked: false,
              },
              {
                id: 5,
                name: "1.1.2",
                moduleId: 1,
                menuCategoryId: 2,
                isChecked: false,
              },
            ],
          },
        ],
        menuItems: [
          {
            id: 6,
            name: "1.2",
            moduleId: 1,
            menuCategoryId: 2,
            isChecked: false,
          },
          {
            id: 7,
            name: "1.3",
            moduleId: 1,
            menuCategoryId: 2,
            isChecked: false,
          },
        ],
      },
      {
        id: 8,
        name: "2",
        isChecked: false,
        menuCategories: [],
        menuItems: [
          {
            id: 9,
            name: "2.1",
            moduleId: 1,
            menuCategoryId: 2,
            isChecked: false,
          },
          {
            id:10,
            name: "2.2",
            moduleId: 1,
            menuCategoryId: 2,
            isChecked: false,
          },
        ],
      },
    ],
    menuItems: [],
  });

  console.log("DocData.sub_doc:", DocData.menuCategories);



  const updateChecked = (cat: MenuCategory): MenuCategory => {
  // อัปเดตลูกก่อน
  const updatedChildren = cat.menuCategories.map(updateChecked);

  // ตรวจสอบ menuItems
  const allMenuItemsChecked = cat.menuItems?.every((item) => item.isChecked) ?? true;

  // ตรวจสอบลูก category
  const allChildrenChecked = updatedChildren.every((child) => child.isChecked);

  // parent ถูกเช็กถ้าลูกทุกตัวถูกเช็ก
  const isChecked = allChildrenChecked && allMenuItemsChecked;

  return {
    ...cat,
    isChecked,
    menuCategories: updatedChildren,
    menuItems: cat.menuItems,
  };
};



  useEffect(() => {
    if (mode === "edit" || mode === "view") {
      if (id) {
        setDocData({
          id: 1,
          name: "Doc 1",
          menuCategories: [
            {
              id: 1,
              name: "แม่",
              isChecked: false,
              menuCategories: [
                {
                  id: 2,
                  name: "ลูก1",
                  isChecked: false,
                  menuCategories: [],
                },
                {
                  id: 3,
                  name: "ลูก2",
                  isChecked: false,
                  menuCategories: [
                    {
                      id: 4,
                      name: "หลาน1",
                      isChecked: false,
                      menuCategories: [],
                    },
                  ],
                },
              ],
            },
          ],
        });
      }
    }
  }, [mode, id]);

  return (
    <div>
      <h2>TEST RECURSIVE</h2>
      <SubDocForm
        data={DocData} // ส่งแม่เลย
        disabled={mode === "view"}
        onChange={(updated) => setDocData(updateChecked(updated as MenuCategory))}
        // focusColor={focusColor}
        // bgResolved={bgColor}
        // contentTextResolved={contentTextColor}
        // contentBgResolved={contentBgColor}
      />
    </div>
  );
};
export default Panel;
