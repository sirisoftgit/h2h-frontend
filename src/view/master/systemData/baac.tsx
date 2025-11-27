import React from 'react'
import { BaacProvinceMaster } from "./baacprovincemaster.component";
import { BaacBranchMaster } from "./baacbranchmaster.component"

const baacComponent = () => {
    return (
        <div>
            <BaacProvinceMaster />
            <BaacBranchMaster />
        </div>
    )
}

export default baacComponent