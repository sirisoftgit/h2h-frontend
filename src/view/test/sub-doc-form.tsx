import Checkbox from "../../component/ui/checkboxGroup.component";
import { MenuCategory, MenuItem } from "../../model/menu.model";
import { Collapse } from "antd";

const { Panel } = Collapse;

interface Props {
  data: MenuCategory | MenuItem;
  disabled: boolean;
  onChange: (updated: MenuCategory | MenuItem) => void;
}

export default function MenuRecursive({ data, disabled, onChange }: Props) {
  const isCategory = (d: MenuCategory | MenuItem): d is MenuCategory =>
    "menuCategories" in d;

  const handleCheckChange = (isChecked: boolean) => {
    if (isCategory(data)) {
      const updateRecursive = (
        cat: MenuCategory,
        checked: boolean
      ): MenuCategory => ({
        ...cat,
        isChecked,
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
      onChange({ ...data, isChecked: isChecked });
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
    data.menuItems?.map((item) => (
        
      <Collapse
        className="menu-item-panel"
        key={item.id}
        style={{ marginBottom: 5, border: "none" }}
        bordered={false}
      >
        <Panel
          key={data.id?.toString() ?? `panel-${data.name}`}
          showArrow={false}
          collapsible="disabled"
          header={
            <div
              className="flex items-center gap-2"
              //   style={{ cursor: "default" }}
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-gray-800">{item.name}</span>

              <Checkbox
                bgColor="#1659A2"
                checked={item.isChecked ?? false}
                onChange={(checked) =>
                  handleChildChange({ ...item, isChecked: checked })
                }
              />
            </div>
          }
          style={{ background: "#fff", border: "1px solid #f0f0f0" }}
        />
      </Collapse>
    ));



  return (
    <Collapse
      defaultActiveKey={[(data as MenuCategory).id.toString()]}
      style={{ marginBottom: 10, background: "#fff" }}
    >
      <Panel
        key={(data as MenuCategory).id.toString()}
        header={
          <div
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-medium text-gray-800">
              {(data as MenuCategory).name}
            </span>

            <Checkbox
              bgColor="#1659A2"
              checked={(data as MenuCategory).isChecked ?? false}
              onChange={(checked) => handleCheckChange(checked)}
            />
          </div>
        }
        showArrow={
          (data as MenuCategory).menuCategories.length > 0 ||
          ((data as MenuCategory).menuItems?.length ?? 0) > 0
        }
        style={{ background: "#009640", border: "none" }}
      >
        {/* ลูก category */}
        {(data as MenuCategory).menuCategories.map((child) => (
          <MenuRecursive
            key={child.id}
            data={child}
            disabled={disabled}
            onChange={handleChildChange}
          />
        ))}

        {/* menuItems */}
        {renderMenuItems()}
      </Panel>
    </Collapse>
  );
}
