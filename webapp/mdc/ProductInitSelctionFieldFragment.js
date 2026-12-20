sap.ui.define([
    "./PropertyInfo",
    "./MdcFilterBarDelegate"
], (PropertyInfo, MdcFilterBarDelegate) => {
    "use strict";
    
    return {
        createContent: function(){
            const aInitialFilterFiledKeys = [
                "CategoryID",
                "SupplierID",
                "ProductID",
                "ProductName",
                "Discontinued"
            ];

            const aInitialFilterFields = [];
                for (const sKey of aInitialFilterFiledKeys) {
                    const propertyInfo = PropertyInfo.ProductPropertyInfosAll.find((info) => info.key === sKey);
                    if (!propertyInfo) {
                        console.warn(`Filter Field key - "${sKey}" is not present in metadata, skipping filter field generation`);
                        continue;
                    }

                    aInitialFilterFields.push(MdcFilterBarDelegate.creatFilteField(`${this?.getId() ?? ""}--filter--${sKey}`, propertyInfo));
                }

                return aInitialFilterFields;
        }
    }
});