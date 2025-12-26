export interface ISuperCheckerReportSearchRes {
    data: {
        listStatus: ISuperCheckerReportListStatus[],
        maker: ISuperCheckerReportSearchData[],
        checker: ISuperCheckerReportSearchData[],
    },
    total?: number
    page?: number
    size?: number
    total_pages?: number
}

export interface ISuperCheckerReportListStatus {
    listStatusId: number
    listStatusName: string
    listStatusKey: keyof ISuperCheckerReportSearchData
}

export type ISuperCheckerReportListStatusWithDynamic =
    ISuperCheckerReportListStatus & {
        [key: string]: string | number | undefined;
    };

export interface ISuperCheckerReportSearchData {
    fullName: string
    status7Count: number
    status8Count: number
    status9Count: number
    status10Count: number
    status11Count: number
    totalCount: number
}