// TS fragments are not supported in UI5 due to transpilation issue hence JS 
sap.ui.define(
    [
        "./PropertyInfo",
        "./MdcUtil"
    ],
    function (PropertyInfo, MdcUtil) {
        "use strict";
        return {
            createContent: function () {
                const aInitialColumnsKeys = [
                    "ProductID",
                    "ProductName",
                    "SupplierID",
                    "CategoryID",
                    "QuantityPerUnit",
                    "UnitPrice",
                    "UnitsInStock"
                ];

                const aInitialColumns = [];
                for (const sKey of aInitialColumnsKeys) {
                    const propertyInfo = PropertyInfo.ProductPropertyInfosAll.find((info) => info.key === sKey);
                    if (!propertyInfo) {
                        console.warn(`Column key - "${sKey}" is not present in metadata, skipping column generation`);
                        continue;
                    }

                    aInitialColumns.push(MdcUtil.createMdcColumn(`${this?.getId() ?? ""}--${sKey}Column`, propertyInfo));
                }

                return aInitialColumns;
            }
        };
    }
);