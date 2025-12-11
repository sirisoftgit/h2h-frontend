import React, { useState, useMemo } from "react";
import InputText from "../../component/ui/inputtext.component";
import BaseForm from "../../component/ui/baseform.component";
import Layout from "../../component/ui/layout.component";
import { Button } from "../../component/ui/button.component";
import DataTable from "../../component/ui/datatable.component";
import Checkbox from "../../component/ui/checkbox.component";
// import Radio from "../../component/ui/radiobutton.component";

const mockData = [
  // เงินฝาก
  {
    collateralType: "เงินฝาก",
    collateralNumber: "256900000001",
    collateralValue: "1,000,000.00",
  },
  {
    collateralType: "เงินฝาก",
    collateralNumber: "256900000002",
    collateralValue: "1,000,000.00",
  },
  {
    collateralType: "เงินฝาก",
    collateralNumber: "256900000003",
    collateralValue: "1,000,000.00",
  },

  // เครื่องจักร
  {
    collateralType: "เครื่องจักร",
    collateralNumber: "256900000011",
    collateralValue: "1,000,000.00",
  },
  {
    collateralType: "เครื่องจักร",
    collateralNumber: "256900000012",
    collateralValue: "1,000,000.00",
  },
  {
    collateralType: "เครื่องจักร",
    collateralNumber: "256900000013",
    collateralValue: "1,000,000.00",
  },

  {
    collateralType: "ไม้ยืนต้น",
    collateralNumber: "256900000022",
    collateralValue: "1,000,000.00",
  },
  {
    collateralType: "ไม้ยืนต้น",
    collateralNumber: "256900000023",
    collateralValue: "1,000,000.00",
  },
  {
    collateralType: "ไม้ยืนต้น",
    collateralNumber: "256900000024",
    collateralValue: "1,000,000.00",
  },
];

const columns = [
  { header: "", key: "checkbox", width: "w-12" },
  { header: "รายการหลักประกัน", key: "collateralType" },
  { header: "Collateral Number", key: "collateralNumber" },
  { header: "มูลค่าหลักประกัน", key: "collateralValue" },
];

export const SearchBusinessGuaranteeContract: React.FC = () => {
  const [isSearchClicked, setIsSearchClicked] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const [selectedGroup, setSelectedGroup] = useState("");

  const [selectedCheckbox, setSelectedCheckbox] = useState<string[]>([]);

  const [selectedFinalRadio, setSelectedFinalRadio] = useState<string>("");

  const handleSearchClick = () => {
    if (inputValue) {
      setIsSearchClicked(true);

      if (groupedData.length > 0) {
        setSelectedGroup(groupedData[0].groupKey);
      }
    }
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
  };

  const handleGroupRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedGroup(e.target.value);
  };

  const groupedData = useMemo(() => {
    const groups: { [key: string]: typeof mockData } = {};
    mockData.forEach((item) => {
      if (!groups[item.collateralType]) {
        groups[item.collateralType] = [];
      }
      groups[item.collateralType].push(item);
    });

    return Object.keys(groups).map((key) => ({
      groupKey: key,
      items: groups[key],
    }));
  }, []);

  return (
    <Layout header="สัญญาหลักประกันทางธุระกิจ">
      {/* SEARCH BOX */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="mb-4">
          <BaseForm
            className="text-[20px] font-bold mb-2"
            label="ค้นหาเลขบัญชีเงินกู้"
          ></BaseForm>

          <BaseForm label="เลขที่บัญชีเงินกู้">
            <InputText
              placeholder="เลขที่บัญชีเงินกู้"
              value={inputValue}
              onChange={handleInputChange}
            />
          </BaseForm>

          <div className="flex items-center justify-end mt-6">
            <div className="w-[140px] h-[35px]">
              <Button
                text={isSearchClicked ? "ค้นหา" : "ค้นหา"}
                bgColor={inputValue ? "#28a745" : "#e0e0e0"}
                textColor={inputValue ? "#ffffff" : "#757575"}
                onClick={() => {
                  if (isSearchClicked) {
                    setIsSearchClicked(false);
                    setInputValue("");
                    setSelectedGroup("");
                    setSelectedCheckbox([]);
                    setSelectedFinalRadio("");
                  } else {
                    handleSearchClick();
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {isSearchClicked && (
        <div className="bg-white p-6 rounded-lg shadow mb-6 mt-6">
          <h6 className="text-xl font-semibold mb-4 text-start">
            รายการหลักประกัน
          </h6>

          {groupedData.map((group) => (
            <div key={group.groupKey} className="mb-6">
              {/* <Radio
                id={`radio-${group.groupKey}`}
                value={group.groupKey}
                label={`หลักประกัน${group.groupKey}`}
                selectedValue={selectedGroup}
                onChange={(e) => setSelectedGroup(e.target.value)}
              /> */}

              {group.groupKey !== "ไม้ยืนต้น" && (
                <div className="mt-2">
                  <DataTable
                    data={group.items.map((item) => ({
                      ...item,
                      checkbox: (
                        <Checkbox
                          checked={selectedCheckbox.includes(
                            item.collateralNumber
                          )}
                          onChange={(checked) => {
                            if (checked) {
                              setSelectedCheckbox((prev) => [
                                ...prev,
                                item.collateralNumber,
                              ]);
                            } else {
                              setSelectedCheckbox((prev) =>
                                prev.filter((x) => x !== item.collateralNumber)
                              );
                            }
                          }}
                        />
                      ),
                    }))}
                    columns={columns}
                    showNo={false}
                  />
                </div>
              )}

              {group.groupKey === "ไม้ยืนต้น" && (
                <div className="mt-4">
                  <DataTable
                    data={group.items.map((item) => ({
                      ...item,
                      checkbox: (
                        <div className="flex justify-center items-center">
                          {/* <Radio
                            value={item.collateralNumber}
                            selectedValue={selectedFinalRadio}
                            label=""
                            onChange={(e) =>
                              setSelectedFinalRadio(e.target.value)
                            }
                          /> */}
                        </div>
                      ),
                    }))}
                    columns={columns}
                    showNo={false}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-end gap-3 mt-8 flex-wrap">
        <div className="w-[100px] h-[35px]">
          <Button
            text="ย้อนกลับ"
            bgColor="#6c757d"
            textColor="#ffffff"
            onClick={() => window.history.back()}
          />
        </div>

        <div className="w-[100px] h-[35px]">
          <Button
            text="บันทึก"
            bgColor="#28a745"
            textColor="#ffffff"
            onClick={() => {
              alert(
                "บันทึก:\n" +
                  JSON.stringify(
                    {
                      selectedGroup,
                      selectedCheckbox,
                      selectedFinalRadio,
                    },
                    null,
                    2
                  )
              );
            }}
          />
        </div>
      </div>
    </Layout>
  );
};
