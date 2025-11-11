import React, { useState } from "react";
import { DownOutlined } from "@ant-design/icons";
import Checkbox from "../../component/ui/checkboxGroup.component";
import { MenuCategory, MenuItem } from "../../model/menu.model";
import { COLORS } from "../../const/color.const";

interface Props {
  data: MenuCategory | MenuItem;
  disabled: boolean;
  onChange: (updated: MenuCategory | MenuItem) => void;
}

export default function MenuRecursive({ data, disabled, onChange }: Props) {
  const isCategory = (d: MenuCategory | MenuItem): d is MenuCategory =>
    "menuCategories" in d;

  const [open, setOpen] = useState(true);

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

  const resolveColor = (color: string): string => {
    if (!color) return color;
    if (color.startsWith("#")) return color;
    const [base, shade] = color.split(".");
    const group = COLORS[base as keyof typeof COLORS];
    if (!group) return color;
    if (
      shade &&
      typeof group === "object" &&
      group[shade as keyof typeof group]
    ) {
      return group[shade as keyof typeof group];
    }
    if (base === "special" && shade && (group as any)[shade]) {
      return (group as any)[shade];
    }
    return color;
  };
  const focusColor = "black.500";
  const bgColor = "green.500";
  const contentTextColor = "green.500";
  const contentBgColor = "white";
  const focusResolved = resolveColor(focusColor);
  const bgResolved = resolveColor(bgColor);
  const contentTextResolved = resolveColor(contentTextColor);
  const contentBgResolved = resolveColor(contentBgColor);

  const renderMenuItems = () =>
    isCategory(data) &&
    data.menuItems?.map((item) => (
      <div
        key={item.id}
        className={`flex items-center justify-between cursor-pointer select-none px-4 py-3 relative`}
        style={{
          color: focusResolved,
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
    ));

  return (
    <div
      className=" border rounded"
      style={{
        backgroundColor: bgResolved,
      }}
    >
      {/* ส่วนหัว Panel */}
      <div
        className={`flex items-center justify-between cursor-pointer select-none px-4 py-3 relative`}
        onClick={() => setOpen(!open)}
        style={{
          color: focusResolved,
          fontWeight: 500,
        }}
      >
        <div className="flex items-center gap-2">
          {/* ลูกศรหมุน */}
          {isCategory(data) && (
            <DownOutlined
              className={`transition-transform ${
                open ? "rotate-0" : "-rotate-90"
              } text-[13px] text-black`}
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

      {open && isCategory(data) && (
        <div className="" style={{ backgroundColor: contentBgResolved }}>
          {/* ลูก category */}
          {data.menuCategories.map((child) => (
            <MenuRecursive
              key={child.id}
              data={child}
              disabled={disabled}
              onChange={handleChildChange}
            />
          ))}

          {/* menuItems */}
          <div style={{ color: contentTextResolved }}>{renderMenuItems()}</div>
        </div>
      )}
    </div>
  );
}
