import React from "react";
import { DownOutlined } from "@ant-design/icons";
import { IMenuCategoryView, IMenuItemView } from "../../../model/menu.model";
import Checkbox from "../../../component/ui/checkbox.component";

interface IPanelProps {
  data: IMenuCategoryView;
  mode?: string;
  focusColor?: string;
  contentBgColor?: string;
  contentTextColor?: string;
  onChange?: (updated: IMenuCategoryView) => void;
}

const RolePanelRecursive: React.FC<IPanelProps> = ({
  data,
  mode,
  focusColor = "black",
  contentBgColor = "white",
  contentTextColor = "black",
  onChange,
}) => {
  const disabled = mode !== "add" && mode !== "edit";

  const toggleCheckParent = (
    node: IMenuCategoryView,
    checked?: boolean
  ): IMenuCategoryView => {
    let newNode: IMenuCategoryView = { ...node };

    // ไล่ลง: set menuItem
    newNode.menuItem = node.menuItem.map((item) => ({
      ...item,
      isChecked: checked ?? node.isChecked,
    }));

    // ไล่ลง: set subMenuCategory
    newNode.subMenuCategorys = node.subMenuCategorys
      ? node.subMenuCategorys.map((child) => toggleCheckParent(child, checked))
      : null;

    // ไล่ขึ้น: ตรวจสอบลูกทั้งหมด
    if (checked === undefined) {
      const allChildrenChecked =
        newNode.subMenuCategorys?.every((c) => c.isChecked) ?? true;
      newNode.isChecked = allChildrenChecked;
    } else {
      newNode.isChecked = checked;
    }

    return newNode;
  };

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
    }

    const newChildren =
      node.subMenuCategorys?.map((child, idx) =>
        idx === childIndex ? toggleCheckParent(child, checked ?? false) : child
      ) ?? [];

    const allChildrenChecked = newChildren.every((c) => c.isChecked);
    const allItemsChecked = node.menuItem.every((i) => i.isChecked);

    return {
      ...node,
      subMenuCategorys: newChildren,
      isChecked: allChildrenChecked && allItemsChecked,
    };
  };

  const handleParentCheck = (checked: boolean) => {
    if (disabled) return;
    const updated = toggleCheckParent(data, checked);
    onChange?.(updated);
  };

  return (
    <div style={{ paddingLeft: 20, borderLeft: "1px solid #ddd" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 5 }}>
        <Checkbox
          checked={data.isChecked}
          onChange={(checked) => handleParentCheck(checked)}
          disabled={disabled}
        />
        <span style={{ color: contentTextColor, marginLeft: 8 }}>
          {data.name}
        </span>
      </div>

      {/* แสดง SubCategories */}
      {data.subMenuCategorys?.map((cat, idx) => (
        <RolePanelRecursive
          key={`cat-${idx}`}
          data={cat}
          mode={mode}
          onChange={(updatedChild) => {
            // แทน child เดิมด้วย updatedChild
            const newChildren =
              data.subMenuCategorys?.map((c, cIdx) =>
                cIdx === idx ? updatedChild : c
              ) ?? [];

            // เช็กว่าลูกทั้งหมดถูกเลือกไหม
            const allChildrenChecked = newChildren.every((c) => c.isChecked);
            const allItemsChecked = data.menuItem.every((i) => i.isChecked);

            const updatedParent: IMenuCategoryView = {
              ...data,
              subMenuCategorys: newChildren,
              isChecked: allChildrenChecked && allItemsChecked,
            };

            onChange?.(updatedParent);
          }}
        />
      ))}

      {/* แสดง MenuItems */}
      {data.menuItem?.map((item, idx) => (
        <div
          key={`item-${idx}`}
          style={{ marginLeft: 30, display: "flex", alignItems: "center" }}
        >
          <Checkbox
            checked={item.isChecked}
            disabled={disabled}
            onChange={(checked) => {
              const updated = toggleCheckChild(data, -1, idx, checked);
              onChange?.(updated);
            }}
          />
          <span style={{ marginLeft: 8 }}>{item.name}</span>
        </div>
      ))}
    </div>
  );
};

export default RolePanelRecursive;
