// PanelRecursive.tsx
import React from "react";
import { DownOutlined } from "@ant-design/icons";
import { IMenuCategoryView, IMenuItemView } from "../../../model/menu.model";
import Checkbox from "../../../component/ui/checkbox.component"

interface IPanelProps {
  data: IMenuCategoryView;
  disabled?: boolean;
  focusColor?: string;
  contentBgColor?: string;
  contentTextColor?: string;
  onChange?: (updated: IMenuCategoryView) => void;
}

const RolePanelRecursive: React.FC<IPanelProps> = ({
  data,
  disabled = false,
  focusColor = "black",
  contentBgColor = "white",
  contentTextColor = "black",
  onChange,
}) => {

  const toggleCheckParent = (
    node: IMenuCategoryView,
    checked: boolean
  ): IMenuCategoryView => ({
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
    node: IMenuCategoryView,
    childIndex: number,
    itemIndex?: number,
    checked?: boolean
  ): IMenuCategoryView => {
    if (itemIndex !== undefined) {

      const newItems = node.menuItem.map((item, idx) =>
        idx === itemIndex ? { ...item, isChecked: checked ?? false } : item
      );

      const allChildrenChecked =
        node.subMenuCategorys?.every((c) => c.isChecked) ?? true;
      const allItemsChecked = newItems.every((i) => i.isChecked);
      return {
        ...node,
        menuItem: newItems,
        isChecked: allChildrenChecked && allItemsChecked,
      };
    } else {
  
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
    data: IMenuCategoryView | IMenuItemView;
    onChange: (updated: IMenuCategoryView | IMenuItemView) => void;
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
    const isCategory = (d: any): d is IMenuCategoryView =>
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
                          i === idx ? (updatedChild as IMenuCategoryView) : c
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
      onChange={(updated) => onChange?.(updated as IMenuCategoryView)}
      focusResolved={resolveColor(focusColor)}
      contentBgResolved={resolveColor(contentBgColor)}
      contentTextResolved={resolveColor(contentTextColor)}
    />
  );
};

export default RolePanelRecursive;

function resolveColor(color: string): string {
  return color.startsWith("#") ? color : color;
}
