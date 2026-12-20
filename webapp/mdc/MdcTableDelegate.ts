import MdcTable from "sap/ui/mdc/Table";
import TableDelegate from "sap/ui/mdc/TableDelegate";
import { ProductPropertyInfosAll } from "./PropertyInfo";
import { createMdcColumn, extractTablePropertyInfo } from "./MdcUtil";
import { AggregationBindingInfo } from "sap/ui/base/ManagedObject";

const MdcTableDelegate = Object.assign({}, TableDelegate);

MdcTableDelegate.fetchProperties = async () => {
    return Promise.resolve(ProductPropertyInfosAll.map((propertyInfo) => { 
        // only take the  TablePropertyInfo so MDC validation does not complain about the additional properties
        return extractTablePropertyInfo(propertyInfo);
    }));
};

MdcTableDelegate.addItem = async (table: MdcTable, propertyKey: string) => {
    const propertyInfo = ProductPropertyInfosAll.find((info) => info.key === propertyKey);
    if (!propertyInfo) { throw new Error(`PropertyInfo not found for key: ${propertyKey}`); }
    const column = createMdcColumn(`${table.getId()}--${propertyKey}Column`, propertyInfo);
    return Promise.resolve(column);
};

MdcTableDelegate.updateBindingInfo = (table: MdcTable, bindingInfo: AggregationBindingInfo) => {
    TableDelegate.updateBindingInfo.call(MdcTableDelegate, table, bindingInfo);
    bindingInfo.path = "/Products";
};

export default MdcTableDelegate;