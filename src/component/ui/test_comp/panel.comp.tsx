import React, { useState, useEffect } from "react";
import { MenuCategory } from "../../../model/menu.model";
import RecursiveCheckPanel from "./sub-doc-form";
import { COLORS } from "../../../const/color.const";

interface PanelProps {
  data: MenuCategory; 
  disabled?: boolean; 
  focusColor?: string;
  contentBgColor?: string;
  contentTextColor?: string;
}

const Panel: React.FC<PanelProps> = ({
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
    setDocData(data); // sync กับ prop เมื่อ data เปลี่ยน
  }, [data]);

  return (
    <div>
      <RecursiveCheckPanel
        data={docData}
        disabled={disabled}
        onChange={(updated) =>
          setDocData(updateChecked(updated as MenuCategory))
        }
        bgResolved={resolveColor(docData.bgColor??"#009640")}
        focusResolved={resolveColor(focusColor)}
        contentBgResolved={resolveColor(contentBgColor)}
        contentTextResolved={resolveColor(contentTextColor)}
      />
    </div>
  );
};

export default Panel;

function resolveColor(color: string): string {
  if (!color) return "white";
  if (color.startsWith("#")) return color;

  const [base, shade] = color.split(".");
  const group = COLORS[base as keyof typeof COLORS];
  if (!group) return color;

  if (shade && typeof group === "object" && (group as any)[shade]) {
    return (group as any)[shade];
  }

  return color;
}
