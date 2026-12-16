import MdcTable from "sap/ui/mdc/Table";
import TableDelegate from "sap/ui/mdc/TableDelegate";
import {ProductPropertyInfos, ProductPropertyInfosAll} from "./PropertyInfo";
import { createMdcColumn } from "./MdcUtil";
import { AggregationBindingInfo } from "sap/ui/base/ManagedObject";

const MdcTableDelegate = Object.assign({}, TableDelegate);

MdcTableDelegate.fetchProperties = async () => {
    return Promise.resolve(ProductPropertyInfos);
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