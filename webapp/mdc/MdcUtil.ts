import { PropertyInfo } from "sap/ui/mdc/util/PropertyHelper";
import { PropertyInfo as TablePropertyInfo} from "sap/ui/mdc/Table";
import MdcColumn from "sap/ui/mdc/table/Column";
import Text from "sap/m/Text";

type Key_Label_Path = Pick<PropertyInfo, "key" | "label" | "path">;

export const createKeyLabelPath = (key: string): Key_Label_Path => {
    return {
        key,
        label: key,
        path: key
    };
};

export const createMdcColumn = (id: string, propertyInfo: TablePropertyInfo): MdcColumn => {
    return new MdcColumn(id,{
        propertyKey: propertyInfo.key,
        header: propertyInfo.label,
        template: new Text({
            text: {
                path: propertyInfo.path,
                type: propertyInfo.dataType
            }
        })
    });
};