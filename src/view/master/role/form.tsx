import { Layout } from "../../../component/ui";
import PanelCheckRecursive from "../../../component/ui/panel.component";
import { MenuCategory } from "../../../model/menu.model";

const myData: MenuCategory[] = [
  {
    id: 1,
    name: "แม่1",
    bgColor: "#009640",
    isChecked: false,
    menuCategories: [
      {
        id: 2,
        name: "ลูก1-1",
        bgColor: "#ECFEF9",
        isChecked: false,
        menuCategories: [
          {
            id: 66,
            name: "ลูก1-1-1",
            bgColor: "#ECFEF9",
            isChecked: false,
            menuCategories: [
              {
                id: 25,
                name: "ลูก1-111",
                bgColor: "#ECFEF9",
                isChecked: false,
                menuCategories: [
                  {
                    id: 23,
                    name: "ลูก1-1-111",
                    bgColor: "#ECFEF9",
                    isChecked: false,
                    menuCategories: [],
                    menuItems: [
                      {
                        id: 10,
                        name: "Item 77",
                        isChecked: false,
                        bgColor: "#fff",
                      },
                    ],
                  },
                ],
                menuItems: [
                  {
                    id: 10,
                    name: "Item 66",
                    isChecked: false,
                    bgColor: "#fff",
                  },
                ],
              },
            ],
            menuItems: [
              { id: 10, name: "Item 55", isChecked: false, bgColor: "#fff" },
            ],
          },
        ],
        menuItems: [
          { id: 10, name: "Item 44", isChecked: false, bgColor: "#fff" },
        ],
      },
      {
        id: 3,
        name: "ลูก1-2",
        bgColor: "#ECFEF9",
        isChecked: false,
        menuCategories: [],
        menuItems: [{ id: 11, name: "Item 2", isChecked: false }],
      },
    ],
    menuItems: [],
  },
  {
    id: 48,
    name: "ลูก2",
    bgColor: "#009640",
    isChecked: false,
    menuCategories: [
      {
        id: 5,
        name: "ลูก2-1",
        bgColor: "#ECFEF9",
        isChecked: false,
        menuCategories: [],
        menuItems: [{ id: 102, name: "Item 3", isChecked: false }],
      },
      {
        id: 6,
        name: "ลูก2-2",
        bgColor: "#ECFEF9",
        isChecked: false,
        menuCategories: [],
        menuItems: [
          { id: 103, name: "Item 4", isChecked: false },
          { id: 1066, name: "Item 5", isChecked: false },
        ],
      },
    ],
    menuItems: [],
  },
];

export default function HomePage() {
  return (
    <Layout header="สิทธิ์การใช้งานระบบ">
      {myData.map((parent) => (
        <PanelCheckRecursive
          key={parent.id}
          data={parent}
          disabled={true}
          focusColor="#fff"
          contentBgColor="#ffffff"
          contentTextColor="black.900"
        />
      ))}
    </Layout>
  );
}
