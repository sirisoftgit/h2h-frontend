// PanelRecursive.tsx
import React from "react";
import { DownOutlined } from "@ant-design/icons";
//
import { MenuCategoryView, MenuItemView } from "../../model/menu.model";
import Checkbox from "./checkboxGroup.component";

interface PanelProps {
  data: MenuCategoryView;
  disabled?: boolean;
  focusColor?: string;
  contentBgColor?: string;
  contentTextColor?: string;
  onChange?: (updated: MenuCategoryView) => void;
}

const PanelCheckRecursive: React.FC<PanelProps> = ({
  data,
  disabled = false,
  focusColor = "black",
  contentBgColor = "white",
  contentTextColor = "black",
  onChange,
}) => {
  const toggleOpenPanel = (
    node: MenuCategoryView,
    path: number[]
  ): MenuCategoryView => {
    if (path.length === 0) return { ...node, checkOpen: !node.checkOpen };
    const [head, ...tail] = path;
    return {
      ...node,
      subMenuCategorys:
        node.subMenuCategorys?.map((child, idx) =>
          idx === head ? toggleOpenPanel(child, tail) : child
        ) ?? [],
    };
  };

  const toggleCheckParent = (
    node: MenuCategoryView,
    checked: boolean
  ): MenuCategoryView => ({
    ...node,
    isChecked: checked,
    subMenuCategorys: node.subMenuCategorys
      ? node.subMenuCategorys.map((child) => ({
          ...child,
          isChecked: checked,
          menuItem: child.menuItem.map((item) => ({
            ...item,
            isChecked: checked,
          })),
          subMenuCategorys: child.subMenuCategorys
            ? child.subMenuCategorys.map((c) => toggleCheckParent(c, checked))
            : null,
        }))
      : null,
    menuItem: node.menuItem.map((item) => ({ ...item, isChecked: checked })),
  });

  const toggleCheckChild = (
    node: MenuCategoryView,
    childIndex: number,
    itemIndex?: number,
    checked?: boolean
  ): MenuCategoryView => {
    if (itemIndex !== undefined) {
      // update menuItem
      const newItems = node.menuItem.map((item, idx) =>
        idx === itemIndex ? { ...item, isChecked: checked ?? false } : item
      );
      // check if all children + items checked → update parent
      const allChildrenChecked =
        node.subMenuCategorys?.every((c) => c.isChecked) ?? true;
      const allItemsChecked = newItems.every((i) => i.isChecked);
      return {
        ...node,
        menuItem: newItems,
        isChecked: allChildrenChecked && allItemsChecked,
      };
    } else {
      // update subMenuCategory
      const newChildren =
        node.subMenuCategorys?.map((child, idx) =>
          idx === childIndex
            ? toggleCheckChild(child, 0, undefined, checked)
            : child
        ) ?? [];
      const allChildrenChecked = newChildren.every((c) => c.isChecked);
      const allItemsChecked = node.menuItem.every((i) => i.isChecked);
      return {
        ...node,
        subMenuCategorys: newChildren,
        isChecked: allChildrenChecked && allItemsChecked,
      };
    }
  };

  const MenuRecursive: React.FC<{
    data: MenuCategoryView | MenuItemView;
    onChange: (updated: MenuCategoryView | MenuItemView) => void;
    focusResolved: string;
    contentBgResolved: string;
    contentTextResolved: string;
    parentIndexes?: number[];
  }> = ({
    data,
    onChange,
    focusResolved,
    contentBgResolved,
    contentTextResolved,
    parentIndexes = [],
  }) => {
    const isCategory = (d: any): d is MenuCategoryView =>
      "subMenuCategorys" in d;

    const handleParentCheck = (checked: boolean) => {
      console.log("parent checked:", checked);
      console.log("parent data:", data);
      if (isCategory(data)) {
        onChange(toggleCheckParent(data, checked));
      }
    };

    const handleChildCheck = (
      childIndex: number,
      itemIndex?: number,
      checked?: boolean
    ) => {
      if (isCategory(data)) {
        onChange(toggleCheckChild(data, childIndex, itemIndex, checked));
      }
    };

    const toggleOpen = () => {
      if (!isCategory(data)) return;
      onChange({
        ...data,
        checkOpen: !data.checkOpen,
      });
    };


    return (
      <div
        className="border rounded"
        style={{ backgroundColor: data.bgColor ?? "#fff" }}
      >
        {/* Header */}
        {isCategory(data) && (
          <div
            className="flex items-center justify-between cursor-pointer select-none px-4 py-3 relative"
            style={{ color: focusResolved, fontWeight: 500 }}
            onClick={toggleOpen}
          >
            <div className="flex items-center gap-2">
              <DownOutlined
                className={`transition-transform ${
                  data.checkOpen ? "rotate-0" : "-rotate-90"
                } text-[13px] text-black`}
              />
              <span>{data.name}</span>
            </div>
            <div
              className="flex justify-center items-center absolute left-2/3 top-2/3 transform -translate-x-2/3 -translate-y-2/3"
              onClick={(e) => e.stopPropagation()}
            >
              <Checkbox
                bgColor="#1659A2"
                checked={data.isChecked ?? false}
                onChange={handleParentCheck}
              />
            </div>
          </div>
        )}

        {/* Content */}
        {isCategory(data) && data.checkOpen && (
          <div style={{ backgroundColor: contentBgResolved }}>
            {data.subMenuCategorys?.map((child, idx) => (
              <MenuRecursive
                key={[...parentIndexes, "cat", idx].join("-")}
                data={child}
                onChange={(updatedChild) => {
                  // update node ของ parent
                  if ("subMenuCategorys" in data) {
                    const newNode = {
                      ...data,
                      subMenuCategorys:
                        data.subMenuCategorys?.map((c, i) =>
                          i === idx ? (updatedChild as MenuCategoryView) : c
                        ) ?? [],
                    };
                    onChange(newNode); // ส่งกลับ parent
                  }
                }}
                focusResolved={contentTextResolved}
                contentBgResolved={contentBgResolved}
                contentTextResolved={contentTextResolved}
                parentIndexes={[...parentIndexes, idx]}
              />
            ))}

            {data.menuItem?.map((item, idx) => (
              <div
                key={[...parentIndexes, "item", idx].join("-")}
                className="flex items-center justify-between cursor-pointer select-none px-4 py-3 relative"
                style={{
                  color: contentTextResolved,
                  backgroundColor: item.bgColor ?? "#fff",
                  fontWeight: 500,
                }}
              >
                <span>{item.name}</span>
                <div
                  className="flex justify-center items-center absolute left-2/3 top-2/3 transform -translate-x-2/3 -translate-y-2/3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Checkbox
                    bgColor="#1659A2"
                    checked={item.isChecked ?? false}
                    onChange={(checked) => handleChildCheck(0, idx, checked)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <MenuRecursive
      data={data}
      onChange={(updated) => onChange?.(updated as MenuCategoryView)}
      focusResolved={resolveColor(focusColor)}
      contentBgResolved={resolveColor(contentBgColor)}
      contentTextResolved={resolveColor(contentTextColor)}
    />
  );
};

export default PanelCheckRecursive;

function resolveColor(color: string): string {
  return color.startsWith("#") ? color : color;
}
