import FilterBarDelegate from "sap/ui/mdc/FilterBarDelegate";
import { ProductPropertyInfosAll } from "./PropertyInfo";
import { extractFilterBarPropertyInfo, FilterBarPropertyInfoAll } from "./MdcUtil";
import FilterBar from "sap/ui/mdc/FilterBar";
import FilterField from "sap/ui/mdc/FilterField";
import ElementRegistry from "sap/ui/core/ElementRegistry";
import ValueHelp from "sap/ui/mdc/ValueHelp";
import BaseDelegate from "./BaseDelegate";

class MdcValueHelp extends ValueHelp {
    constructor(...args: ConstructorParameters<typeof ValueHelp>) {
        super(...args);
    }
};

const MdcFilterBarDelegate = Object.assign({}, FilterBarDelegate, BaseDelegate);

MdcFilterBarDelegate.fetchProperties = async () => {
    return ProductPropertyInfosAll.map(proprtyInfo => extractFilterBarPropertyInfo(proprtyInfo));
};

MdcFilterBarDelegate.addItem = async (filterBar: FilterBar, propertyName, propertyBag) => {
    const propertyInfo = ProductPropertyInfosAll.find((propertyInfo) => propertyInfo.key === propertyName);
    if (!propertyInfo) { throw new Error(`PropertyInfo not found for key: ${propertyName}`); }

    const id = `${filterBar.getId()}--filter--${propertyName}`;
    return ElementRegistry.get(id) as FilterField ?? creatFilteField(id, propertyInfo);
};

MdcFilterBarDelegate.removeItem = async (filterBar: FilterBar, filterField: FilterField) => {
    filterField.destroy();
    return true;
}

export default MdcFilterBarDelegate;

// Util Function
export const creatFilteField = (id: string, propertyInfo: FilterBarPropertyInfoAll): FilterField => {
    const isBoolean = propertyInfo.dataType.includes("Boolean");

    return new FilterField(id, {
        dataType: propertyInfo.dataType,
        conditions: `{$filters>/conditions/${propertyInfo.key}}`,
        propertyKey: propertyInfo.key,
        required: propertyInfo.required,
        label: propertyInfo.label,
        maxConditions: propertyInfo.maxConditions,
        delegate: { name: "mdc/mdc/FieldBaseDelegate", payload: {} }
    });
};