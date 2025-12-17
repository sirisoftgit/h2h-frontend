import { useState } from "react";
import BaseForm from "../../component/ui/baseform.component";
import { Button } from "../../component/ui/button.component";
import InputText from "../../component/ui/inputtext.component";
import Layout from "../../component/ui/layout.component";

const RequestFormSearchCreateEdit: React.FC = () => {
    const [search, setSearch] = useState<string>()
    const [currentSearch, setCurrentSearch] = useState<string>()
    const [searchResult, setSearchResult] = useState<any[]>([])

    const handleSearch = () => {
        
    }

    return <div>
        <Layout header="สัญญาหลักประกันทางธุรกิจ">
            <div className={`bg-white border rounded-[12px] overflow-hidden`}>
                <div className="flex items-center justify-between cursor-pointer h-[72px] px-[20px]">
                    <div className="flex items-center">
                        <h5 className="text-[16px] text-[#222222] font-bold">ค้นหาเลขที่บัญชีเงินกู้</h5>
                    </div>
                </div>
                <div className={`block w-full pl-[20px] pr-[20px] pb-4 overflow-hidden`}>
                    <div className="w-full">
                        <BaseForm className="text-[14px]" label="เลขที่บัญชีเงินกู้">
                            <InputText
                                placeholder="เลขที่บัญชีเงินกู้"
                                value={search}
                                maxLength={12}
                                onChange={(e) => setSearch(e)}
                            />
                        </BaseForm>
                    </div>
                    <BaseForm>
                        <div className="flex justify-end gap-4">
                            <div className="w-[120px] h-[40px]">
                                <Button
                                    text="ค้นหา"
                                    onClick={handleSearch}
                                    bgColor={!search ? "#A4A4A4" : undefined}
                                    disabled={!search}
                                />
                            </div>
                        </div>
                    </BaseForm>
                </div>
            </div>
        </Layout>
    </div>
}

export default RequestFormSearchCreateEdit;