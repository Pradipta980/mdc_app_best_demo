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
                const initialColumnsKeys = [
                    "ProductID",
                    "ProductName",
                    "SupplierID",
                    "CategoryID",
                    "QuantityPerUnit",
                    "UnitPrice",
                    "UnitsInStock"
                ];

                const initialColumns = [];
                for (const key of initialColumnsKeys) {
                    const propertyInfo = PropertyInfo.ProductPropertyInfosAll.find((info) => info.key === key);
                    if (!propertyInfo) {
                        console.warn(`Column key - "${key}" is not present in metadata, skipping column generation`);
                        continue;
                    }

                    initialColumns.push(MdcUtil.createMdcColumn(`${this?.getId() ?? ""}--${key}Column`, propertyInfo));
                }

                return initialColumns;
            }
        };
    }
);