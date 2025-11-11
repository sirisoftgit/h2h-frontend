// PanelRecursive.tsx
import React, { useState, useEffect } from "react";
import { DownOutlined } from "@ant-design/icons";
import Checkbox from "./checkboxGroup.component";
import { MenuCategory, MenuItem } from "../../model/menu.model";

// Model

// Panel Props
interface PanelProps {
  data: MenuCategory;
  disabled?: boolean;
  focusColor?: string;
  contentBgColor?: string;
  contentTextColor?: string;
}

const PanelCheckRecursive: React.FC<PanelProps> = ({
  data,
  disabled = false,
  focusColor = "black.500",
  contentBgColor = "white",
  contentTextColor = "black.500",
}) => {
  const [docData, setDocData] = useState<MenuCategory>(data);

  const updateChecked = (cat: MenuCategory): MenuCategory => {
    const updatedChildren = cat.menuCategories.map(updateChecked);
    const allMenuItemsChecked =
      cat.menuItems?.every((item) => item.isChecked) ?? true;
    const allChildrenChecked = updatedChildren.every((c) => c.isChecked);
    const isChecked = allChildrenChecked && allMenuItemsChecked;

    return {
      ...cat,
      isChecked,
      menuCategories: updatedChildren,
      menuItems: cat.menuItems,
    };
  };

  useEffect(() => {
    setDocData(data);
  }, [data]);

  // Recursive component
  const MenuRecursive: React.FC<{
    data: MenuCategory | MenuItem;
    disabled: boolean;
    onChange: (updated: MenuCategory | MenuItem) => void;
    focusResolved: string;
    contentBgResolved: string;
    contentTextResolved: string;
  }> = ({
    data,
    disabled,
    onChange,
    focusResolved,
    contentBgResolved,
    contentTextResolved,
  }) => {
    const isCategory = (d: MenuCategory | MenuItem): d is MenuCategory =>
      "menuCategories" in d;

    const [open, setOpen] = useState(false);
    const panelBg = data.bgColor ?? "#fff";

    const handleCheckChange = (isChecked: boolean) => {
      if (isCategory(data)) {
        const updateRecursive = (
          cat: MenuCategory,
          checked: boolean
        ): MenuCategory => ({
          ...cat,
          isChecked: checked,
          menuCategories: cat.menuCategories.map((child) =>
            updateRecursive(child, checked)
          ),
          menuItems: cat.menuItems?.map((item) => ({
            ...item,
            isChecked: checked,
          })),
        });
        onChange(updateRecursive(data, isChecked));
      } else {
        onChange({ ...data, isChecked });
      }
    };

    const handleChildChange = (updatedChild: MenuCategory | MenuItem) => {
      if (!isCategory(data)) return;

      if ("menuCategories" in updatedChild) {
        const newChildren = data.menuCategories.map((child) =>
          child.id === updatedChild.id ? updatedChild : child
        );
        const parentChecked = newChildren.every((c) => c.isChecked);
        onChange({
          ...data,
          menuCategories: newChildren,
          isChecked: parentChecked,
        });
      } else if (data.menuItems) {
        const newItems = data.menuItems.map((item) =>
          item.id === updatedChild.id ? updatedChild : item
        );
        onChange({ ...data, menuItems: newItems });
      }
    };

    const renderMenuItems = () =>
      isCategory(data) &&
      data.menuItems?.map((item) => {
        const itemBg = item.bgColor ?? "#fff";
        return (
          <div
            key={item.id}
            className="flex items-center justify-between cursor-pointer select-none px-4 py-3 relative"
            style={{
              color: contentTextResolved,
              backgroundColor: itemBg,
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
                onChange={(checked) =>
                  handleChildChange({ ...item, isChecked: checked })
                }
              />
            </div>
          </div>
        );
      });

    return (
      <div className="border rounded" style={{ backgroundColor: panelBg }}>
        {/* Header */}
        <div
          className={`flex items-center justify-between cursor-pointer select-none px-4 py-3 relative`}
          style={{
            color: focusResolved,
            fontWeight: 500,
          }}
        >
          <div className="flex items-center gap-2">
            {isCategory(data) && (
              <DownOutlined
                style={{
                  color: focusResolved,
                  fontWeight: 500,
                }}
                className={`transition-transform ${
                  open ? "rotate-0" : "-rotate-90"
                } text-[13px] text-black`}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(!open);
                }}
              />
            )}
            <span>{isCategory(data) ? data.name : data.name}</span>
          </div>

          {isCategory(data) && (
            <div
              className="flex justify-center items-center absolute left-2/3 top-2/3 transform -translate-x-2/3 -translate-y-2/3"
              onClick={(e) => e.stopPropagation()}
            >
              <Checkbox
                bgColor="#1659A2"
                checked={data.isChecked ?? false}
                onChange={(checked) => handleCheckChange(checked)}
              />
            </div>
          )}
        </div>

        {/* Content */}
        {open && isCategory(data) && (
          <div style={{ backgroundColor: contentBgResolved }}>
            {data.menuCategories.map((child) => (
              <MenuRecursive
                key={child.id}
                data={child}
                disabled={disabled}
                onChange={handleChildChange}
                focusResolved={contentTextResolved}
                contentBgResolved={contentBgResolved}
                contentTextResolved={contentTextResolved}
              />
            ))}
            <div style={{ color: contentTextResolved }}>
              {renderMenuItems()}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <MenuRecursive
        data={docData}
        disabled={disabled}
        onChange={(updated) =>
          setDocData(updateChecked(updated as MenuCategory))
        }
        focusResolved={resolveColor(focusColor)}
        contentBgResolved={resolveColor(contentBgColor)}
        contentTextResolved={resolveColor(contentTextColor)}
      />
    </div>
  );
};

export default PanelCheckRecursive;

// ใช้ COLORS ถ้าต้องการ map จาก color string
function resolveColor(color: string): string {
  return color.startsWith("#") ? color : color; // simple, ปรับได้ตามต้องการ
}
