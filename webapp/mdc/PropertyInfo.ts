import { PropertyInfo as TablePropertyInfo } from "sap/ui/mdc/Table";
import { createKeyLabelPath } from "./MdcUtil";

export type AdditionalPropertyInfo = {
    importance?: "High" | "Medium" | "Low";
};
export type ProductPropertyInfoAll = TablePropertyInfo & AdditionalPropertyInfo;

export const ProductPropertyInfosAll: ProductPropertyInfoAll[] = [
    {
        ...createKeyLabelPath("ProductID"),
        dataType: "sap.ui.model.odata.type.Int32",
        importance: "High",
    },
    {
        ...createKeyLabelPath("ProductName"),
        dataType: "sap.ui.model.odata.type.String",
        importance: "High"
    },
    {
        ...createKeyLabelPath("SupplierID"),
        dataType: "sap.ui.model.odata.type.Int32",
		groupable: true,
        importance: "Medium"
    },
    {
        ...createKeyLabelPath("CategoryID"),
        dataType: "sap.ui.model.odata.type.Int32",
		groupable: true,
        importance: "High"
    },
    {
        ...createKeyLabelPath("QuantityPerUnit"),
        dataType: "sap.ui.model.odata.type.String",
        importance: "Medium"
    },
    {
        ...createKeyLabelPath("UnitPrice"),
        dataType: "sap.ui.model.odata.type.Decimal",
        importance: "Low"
    },
    {
        ...createKeyLabelPath("UnitsInStock"),
        dataType: "sap.ui.model.odata.type.Int16",
        importance: "Low"
    },
    {
        ...createKeyLabelPath("UnitsOnOrder"),
        dataType: "sap.ui.model.odata.type.Int16",
        importance: "Low"
    },
    {
        ...createKeyLabelPath("ReorderLevel"),
        dataType: "sap.ui.model.odata.type.Int16",
        importance: "Low"
    },
    {
        ...createKeyLabelPath("Discontinued"),
        dataType: "sap.ui.model.odata.type.Boolean",
		groupable: true, importance: "High"
    }
];

export const ProductPropertyInfos = ProductPropertyInfosAll.map((propertyInfo) => {
    const { importance, ...tablePropertyInfo } = propertyInfo;
    return tablePropertyInfo;
});