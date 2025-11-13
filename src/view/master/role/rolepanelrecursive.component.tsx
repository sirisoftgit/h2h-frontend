// PanelRecursive.tsx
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

    newNode.menuItem = node.menuItem.map((item) => ({
      ...item,
      isChecked: checked ?? node.isChecked,
    }));

    newNode.subMenuCategorys = node.subMenuCategorys
      ? node.subMenuCategorys.map((child) => toggleCheckParent(child, checked))
      : null;

    // ไล่ขึ้น: ถ้าไม่ได้กำหนด checked ให้เช็คลูกทั้งหมด
    if (checked === undefined) {
      const allChildrenChecked =
        newNode.subMenuCategorys?.every((c) => c.isChecked) ?? true;
      const allItemsChecked = newNode.menuItem.every((i) => i.isChecked);
      newNode.isChecked = allChildrenChecked && allItemsChecked;
    } else {
      // กรณีส่ง checked มา → บังคับค่า isChecked ของตัวเอง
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
        idx === childIndex
          ? { ...toggleCheckParent(child, checked ?? false) }
          : child
      ) ?? [];

    // ตรวจสอบอีกครั้งหลังอัปเดต subcategory
    const allChildrenChecked = newChildren.every((c) => c.isChecked);
    const allItemsChecked = node.menuItem.every((i) => i.isChecked);

    return {
      ...node,
      subMenuCategorys: newChildren,
      isChecked: allChildrenChecked && allItemsChecked,
    };
  };

  const MenuRecursive: React.FC<{
    rootData: IMenuCategoryView;
    data: IMenuCategoryView | IMenuItemView;
    onChange: (updated: IMenuCategoryView | IMenuItemView) => void;
    focusResolved: string;
    contentBgResolved: string;
    contentTextResolved: string;
    parentIndexes?: number[];
  }> = ({
    rootData,
    data,
    onChange,
    focusResolved,
    contentBgResolved,
    contentTextResolved,
    parentIndexes = [],
  }) => {
    const isCategory = (d: any): d is IMenuCategoryView =>
      "subMenuCategorys" in d;

    const handleParentCheck = (root: IMenuCategoryView, checked: boolean) => {
      if (disabled) return;

      const updatedNode = toggleCheckParent(root, checked);
      const updatedRoot = updateNodeInTree(
        rootData,
        parentIndexes,
        updatedNode
      );

      console.log(updatedRoot); // log tree ทั้งต้น
      onChange(updatedRoot);
    };

    const handleChildCheck = (
      root: IMenuCategoryView,
      childIndex: number,
      itemIndex?: number,
      checked?: boolean
    ) => {
      if (disabled) return;

      const updatedNode = toggleCheckChild(
        root,
        childIndex,
        itemIndex,
        checked
      );
      const updatedRoot = updateNodeInTree(
        rootData,
        parentIndexes,
        updatedNode
      );

      console.log(updatedRoot); // log tree ทั้งต้น
      onChange(updatedRoot);
    };

    function updateNodeInTree(
      root: IMenuCategoryView,
      indexes: number[],
      updatedNode: IMenuCategoryView | IMenuItemView
    ): IMenuCategoryView {
      if (indexes.length === 0) {
        return updatedNode as IMenuCategoryView;
      }

      const [currentIndex, ...rest] = indexes;

      if (!root.subMenuCategorys) return root;

      return {
        ...root,
        subMenuCategorys: root.subMenuCategorys.map((child, idx) =>
          idx === currentIndex
            ? updateNodeInTree(child as IMenuCategoryView, rest, updatedNode)
            : child
        ),
      };
    }
    const toggleOpen = () => {
      if (!isCategory(data)) return;

      const updatedRoot = updateNodeInTree(rootData, parentIndexes, {
        ...data,
        checkOpen: !data.checkOpen,
      });

      console.log(updatedRoot); // log tree ทั้งต้น
      onChange(updatedRoot);
    };

    return (
      <div
        className="border rounded"
        style={{ backgroundColor: data.bgColor ?? "#fff" }}
      >
        {/* Header */}
        {isCategory(data) && (
          <div
            className={`flex items-center justify-between select-none px-4 py-3 relative cursor-pointer
            }`}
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
                onChange={(checked) => handleParentCheck(data, checked)}
                disabled={disabled}
              />
            </div>
          </div>
        )}

        {/* Content */}
        {isCategory(data) && data.checkOpen && (
          <div style={{ backgroundColor: contentBgResolved }}>
            {data.subMenuCategorys?.map((child, idx) => (
              <MenuRecursive
                key={[...parentIndexes, idx].join("-")}
                data={child}
                rootData={rootData}
                onChange={onChange}
                focusResolved={contentTextResolved}
                contentBgResolved={contentBgResolved}
                contentTextResolved={contentTextResolved}
                parentIndexes={[...parentIndexes, idx]}
              />
            ))}

            {data.menuItem?.map((item, idx) => (
              <div
                key={[...parentIndexes, "item", idx].join("-")}
                className={`flex items-center justify-between select-none px-4 py-3 relative ${
                  disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                }`}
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
                    onChange={(checked) =>
                      handleChildCheck(data, 0, idx, checked)
                    }
                    disabled={disabled}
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
      rootData={data}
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
