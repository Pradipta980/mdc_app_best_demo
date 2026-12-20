import MdcTable from "sap/ui/mdc/Table";
import TableDelegate from "sap/ui/mdc/TableDelegate";
import { ProductPropertyInfosAll } from "./PropertyInfo";
import { createMdcColumn, extractTablePropertyInfo } from "./MdcUtil";
import { AggregationBindingInfo } from "sap/ui/base/ManagedObject";
import ElementRegistry from "sap/ui/core/ElementRegistry";
import Column from "sap/ui/mdc/table/Column";
import BaseDelegate from "./BaseDelegate";

const MdcTableDelegate = Object.assign({}, TableDelegate, BaseDelegate);

MdcTableDelegate.fetchProperties = async () => {
    return ProductPropertyInfosAll.map((propertyInfo) => {
        // only take the  TablePropertyInfo so MDC validation does not complain about the additional properties
        return extractTablePropertyInfo(propertyInfo);
    });
};

MdcTableDelegate.addItem = async (table: MdcTable, propertyKey: string) => {
    const propertyInfo = ProductPropertyInfosAll.find((info) => info.key === propertyKey);
    if (!propertyInfo) { throw new Error(`PropertyInfo not found for key: ${propertyKey}`); }
    const id = `${table.getId()}--column--${propertyKey}`;
    return ElementRegistry.get(id) as Column ?? createMdcColumn(id, propertyInfo);
};

MdcTableDelegate.removeItem = async (table: MdcTable, column: Column) => {
    column.destroy();
    return true;
}

MdcTableDelegate.updateBindingInfo = (table: MdcTable, bindingInfo: AggregationBindingInfo) => {
    TableDelegate.updateBindingInfo.call(MdcTableDelegate, table, bindingInfo);
    bindingInfo.path = "/Products";
};

export default MdcTableDelegate;