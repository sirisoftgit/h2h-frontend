import { useParams } from "react-router-dom";
import { MenuCategory } from "../../model/menu.model";

import { useEffect, useState } from "react";
import SubDocForm from "./sub-doc-form";

type Params = {
  mode?: string;
  id?: string;
};

export default function HomePage() {
  const { mode, id } = useParams<Params>();
  const [DocData, setDocData] = useState<MenuCategory>({
    id: 1,
    name: "Doc ตัวอย่าง",
    checked: false,
    menuCategories: [
      {
        id: 1,
        name: "แม่",
        checked: false,
        menuCategories: [
          {
            id: 2,
            name: "ลูก1",
            checked: false,
            menuCategories: [],
            menuItems: [
              {
                id: 101,
                name: "Item 1",
                moduleId: 1,
                menuCategoryId: 2,
                isChecked: false,
              },
              {
                id: 101,
                name: "Item 1",
                moduleId: 1,
                menuCategoryId: 2,
                isChecked: false,
              },
            ],
          },
          {
            id: 2,
            name: "ลูก1",
            checked: false,
            menuCategories: [],
            menuItems: [
              {
                id: 101,
                name: "Item 1",
                moduleId: 1,
                menuCategoryId: 2,
                isChecked: false,
              },
              {
                id: 101,
                name: "Item 1",
                moduleId: 1,
                menuCategoryId: 2,
                isChecked: false,
              },
            ],
          },
        ],
        menuItems: [],
      },
    ],
    menuItems: [],
  });

  console.log("DocData.sub_doc:", DocData.menuCategories);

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
              checked: false,
              menuCategories: [
                {
                  id: 2,
                  name: "ลูก1",
                  checked: false,
                  menuCategories: [],
                },
                {
                  id: 3,
                  name: "ลูก2",
                  checked: false,
                  menuCategories: [
                    {
                      id: 4,
                      name: "หลาน1",
                      checked: false,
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
      <h2>{DocData.name}</h2>
      {DocData.menuCategories.map((sd, i) => (
        <SubDocForm
          key={sd.id}
          data={sd}
          disabled={mode === "view"}
          onChange={(updated) => {
            const newCategories = [...DocData.menuCategories];
            newCategories[i] = updated as MenuCategory;
            setDocData({ ...DocData, menuCategories: newCategories });
          }}
        />
      ))}
    </div>
  );
}
