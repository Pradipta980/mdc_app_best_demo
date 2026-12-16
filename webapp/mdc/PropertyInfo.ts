import { PropertyInfo as TablePropertyInfo } from "sap/ui/mdc/Table";
import { createKeyLabelPath } from "./MdcUtil";

const ProductPropertyInfos: TablePropertyInfo[] = [
    {
        ...createKeyLabelPath("ProductID"),
        dataType: "sap.ui.model.odata.type.Int32"
    },
    {
        ...createKeyLabelPath("ProductName"),
        dataType: "sap.ui.model.odata.type.String"
    },
    {
        ...createKeyLabelPath("SupplierID"),
        dataType: "sap.ui.model.odata.type.Int32"
    },
    {
        ...createKeyLabelPath("CategoryID"),
        dataType: "sap.ui.model.odata.type.Int32"
    },
    {
        ...createKeyLabelPath("QuantityPerUnit"),
        dataType: "sap.ui.model.odata.type.String"
    },
    {
        ...createKeyLabelPath("UnitPrice"),
        dataType: "sap.ui.model.odata.type.Decimal"
    },
    {
        ...createKeyLabelPath("UnitsInStock"),
        dataType: "sap.ui.model.odata.type.Int16"
    },
    {
        ...createKeyLabelPath("UnitsOnOrder"),
        dataType: "sap.ui.model.odata.type.Int16"
    },
    {
        ...createKeyLabelPath("ReorderLevel"),
        dataType: "sap.ui.model.odata.type.Int16"
    },
    {
        ...createKeyLabelPath("Discontinued"),
        dataType: "sap.ui.model.odata.type.Boolean"
    }
];

export default ProductPropertyInfos;