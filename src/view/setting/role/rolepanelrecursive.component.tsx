import React from "react";
import { DownOutlined } from "@ant-design/icons";
import { IMenuCategoryView } from "../../../model/menu.model";
import Checkbox from "../../../component/ui/checkbox.component";
import { COLORS } from "../../../const/color.const";

interface IPanelProps {
  data: IMenuCategoryView;
  mode?: string;
  focusColor?: string;
  level?: number;
  contentBgColor?: string;
  contentTextColor?: string;
  toggle?: number;
  onChange?: (updated: IMenuCategoryView) => void;
}

const colorText: string[] = ["#ffffffff", "#000", "#000"];
const bgColorSet: string[] = [
  COLORS.SPECIAL.EMERALD_GREEN,
  COLORS.SPECIAL.MINT_BREEZE,
];

const RolePanelRecursive: React.FC<IPanelProps> = ({
  data,
  mode,
  level = 1,
  onChange,
}) => {
  const disabled = mode !== "add" && mode !== "edit";
  const toggleCheckParent = (
    node: IMenuCategoryView,
    checked?: boolean,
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
  const toggleOpen = () => {
    if (!isCategory(data)) return;

    const updated: IMenuCategoryView = {
      ...data,
      checkOpen: !data.checkOpen,
    };

    onChange?.(updated);
  };

  const toggleCheckChild = (
    node: IMenuCategoryView,
    childIndex: number,
    itemIndex?: number,
    checked?: boolean,
    isToggle?: boolean,
    itemId?: number,
  ): IMenuCategoryView => {
    if (itemIndex !== undefined) {
      if (checked && isToggle) {
        node.toggle = itemId
      } else {
        node.toggle = undefined
      }
      const newItems = node.menuItem.map((item, idx) =>
        idx === itemIndex ? {
          ...item, isChecked: checked ?? false
        } : item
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

  const isCategory = (d: any): d is IMenuCategoryView =>
    "subMenuCategorys" in d;
  const toggleItem = data.menuItem?.find(
    item => item.isChecked && item.isToggle
  )

  if (toggleItem) {
    data.toggle = toggleItem.menuItemId
    console.log('data.toggle', data.toggle)
    console.log('toggleItem', toggleItem.menuItemName)
    console.log('data.menuItem?', data.menuItem)
  }
  return (
    <div
      className="border"
      style={{ backgroundColor: bgColorSet[level - 1] ?? "#fff" }}
    >
      {isCategory(data) && (
        <div>
          <div
            role="button"
            tabIndex={0}
            className={`flex items-center justify-between select-none px-4 py-3 relative cursor-pointer
            }`}
            style={{ color: colorText[level - 1], fontWeight: 500 }}
            onClick={toggleOpen}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault(); // กัน Space scroll
                toggleOpen();
              }
            }}
          >
            <div className="flex items-center gap-2">
              <DownOutlined
                className={`transition-transform font-bold ${data.checkOpen ? "rotate-0" : "-rotate-90"
                  } text-[13px]`}
                style={{ color: colorText[level - 1] }}
              />
              <span>{data.menuCategoryName}</span>
            </div>
            <div
              className="flex justify-center items-center absolute left-2/3 top-2/3 transform -translate-x-2/3 -translate-y-2/3"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
              role="presentation"
            >
              {!data.isHide && (
                <Checkbox
                  bgColor={COLORS.SPECIAL.OCEAN_BLUE}
                  checked={data.isChecked}
                  onChange={(checked) => handleParentCheck(checked)}
                  disabled={disabled}
                />
              )}
            </div>
          </div>

          {/* แสดง SubCategories */}
          {data.checkOpen &&
            data.subMenuCategorys?.map((cat, idx) => {
              return (
                <div
                  key={`cat-${cat.menuCategoryId}-${idx}`}
                  style={{ backgroundColor: data.bgColor }}
                >
                  <RolePanelRecursive
                    data={cat}
                    mode={mode}
                    level={level + 1}
                    focusColor={colorText[level - 1]}
                    contentBgColor={bgColorSet[level - 1]}
                    contentTextColor={colorText[level - 1]}
                    onChange={(updatedChild) => {
                      const newChildren =
                        data.subMenuCategorys?.map((c, cIdx) =>
                          cIdx === idx ? updatedChild : c
                        ) ?? [];
                      // เช็กว่าลูกทั้งหมดถูกเลือกไหม
                      const allChildrenChecked = newChildren.every(
                        (c) => c.isChecked
                      );
                      const allItemsChecked = data.menuItem.every(
                        (i) => i.isChecked
                      );

                      const updatedParent: IMenuCategoryView = {
                        ...data,
                        subMenuCategorys: newChildren,
                        isChecked: allChildrenChecked && allItemsChecked,
                      };

                      onChange?.(updatedParent);
                    }}
                  />
                </div>
              );
            })}
        </div>
      )}

      {/* แสดง MenuItems */}
      {data.checkOpen &&
        data.menuItem?.map((item, idx) => {
          //  if(item.isChecked && item.isToggle){
          //     data.toggle = idx
          //   }
          return (
            <div
              key={`item-${item.menuItemId}-${idx}`}
              className={`flex items-center justify-between select-none px-4 py-3 relative  "opacity-50 cursor-not-allowed" : "cursor-pointer"
            }`}
              style={{
                color: colorText[level + 1],
                backgroundColor: item.bgColor || "#fff",
              }}
            >
              <span style={{ marginLeft: 8 }}>{item.menuItemName}</span>
              <div
                className="flex justify-center items-center absolute left-2/3 top-2/3 transform -translate-x-2/3 -translate-y-2/3"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                role="presentation"
              >
                <Checkbox
                  bgColor={COLORS.SPECIAL.OCEAN_BLUE}
                  checked={item.isChecked}
                  disabled={disabled || (data.toggle != item.menuItemId && data.toggle != undefined)}
                  onChange={(checked) => {
                    const updated = toggleCheckChild(data, -1, idx, checked, item.isToggle, item.menuItemId);
                    onChange?.(updated);
                  }}
                />
              </div>
            </div>
          )
        })}
    </div>
  );
};

export default RolePanelRecursive;
