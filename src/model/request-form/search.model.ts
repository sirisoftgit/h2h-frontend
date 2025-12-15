export interface IRequestFormSearchResult {
    cid: string
    assetType: string,
    assetTypeId: number,
    assetItems: IAssetItemForCreate[]
}

export interface IAssetItemForCreate {
    assetTypeId:number
    assetType: string,
    collateralNumber: string,
    collateralValue: string
}