import { MenuCategory, MenuItem } from "../../model/menu.model";
import { Collapse, Checkbox } from "antd";

const { Panel } = Collapse;

interface Props {
  data: MenuCategory | MenuItem;
  disabled: boolean;
  onChange: (updated: MenuCategory | MenuItem) => void;
}

export default function MenuRecursive({ data, disabled, onChange }: Props) {

  const isCategory = (d: MenuCategory | MenuItem): d is MenuCategory =>
    "menuCategories" in d;


  const handleCheckChange = (checked: boolean) => {
    if (isCategory(data)) {
      const updateRecursive = (cat: MenuCategory, checked: boolean): MenuCategory => ({
        ...cat,
        checked,
        menuCategories: cat.menuCategories.map((child) => updateRecursive(child, checked)),
        menuItems: cat.menuItems?.map((item) => ({ ...item, isChecked: checked })),
      });
      onChange(updateRecursive(data, checked));
    } else {
      onChange({ ...data, isChecked: checked });
    }
  };


  const handleChildChange = (updatedChild: MenuCategory | MenuItem) => {
    if (!isCategory(data)) return;

    if ("menuCategories" in updatedChild) {

      const newChildren = data.menuCategories.map((child) =>
        child.id === updatedChild.id ? updatedChild : child
      );
      const parentChecked = newChildren.every((c) => c.checked);
      onChange({ ...data, menuCategories: newChildren, checked: parentChecked });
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
      <div key={item.id} style={{ paddingLeft: 20, marginBottom: 5 }}>
        <Checkbox
          checked={item.isChecked ?? false}
          onChange={(e) =>
            handleChildChange({ ...item, isChecked: e.target.checked })
          }
          disabled={disabled}
        >
          {item.name}
        </Checkbox>
      </div>
    ));

  // ถ้าเป็น MenuItem แสดง Checkbox ธรรมดา
  if (!isCategory(data)) {
    return (
      <div style={{ paddingLeft: 20, marginBottom: 5 }}>
        <Checkbox
          checked={data.isChecked ?? false}
          onChange={(e) => handleCheckChange(e.target.checked)}
          disabled={disabled}
        >
          {data.name}
        </Checkbox>
      </div>
    );
  }

  // ถ้า category ไม่มีลูก category หรือ item menu แสดง checkbox ธรรมดา
  const hasChildren =
    data.menuCategories.length > 0 || (data.menuItems && data.menuItems.length > 0);

  if (!hasChildren) {
    return (
      <div style={{ paddingLeft: 20, marginBottom: 5  }}>
        <Checkbox
          checked={data.checked ?? false}
          onChange={(e) => handleCheckChange(e.target.checked)}
          disabled={disabled}
        >
          {data.name}
        </Checkbox>
      </div>
    );
  }

  // Category มีลูก ใช้ Collapse + Panel
  return (
    <Collapse defaultActiveKey={[data.id.toString()]} style={{ marginBottom: 10 }}>
      <Panel
        key={data.id.toString()}
        header={
          <div onClick={(e) => e.stopPropagation()} style={{ width: "100%" }}>
            <Checkbox
              checked={data.checked ?? false}
              onChange={(e) => handleCheckChange(e.target.checked)}
              disabled={disabled}
            >
              {data.name}
            </Checkbox>
          </div>
        }
        showArrow={hasChildren}
        style={{background:"#fff"}}
      >
        {/* Render ลูก category recursively */}
        {data.menuCategories.map((child) => (
          <MenuRecursive
            key={child.id}
            data={child}
            disabled={disabled}
            onChange={handleChildChange}
          />
        ))}
        {/* Render item menu ของ category */}
        {renderMenuItems()}
      </Panel>
    </Collapse>
  );
}
