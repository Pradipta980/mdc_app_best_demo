import { PropertyInfo } from "sap/ui/mdc/util/PropertyHelper";
import MdcColumn from "sap/ui/mdc/table/Column";
import Text from "sap/m/Text";
import { ProductPropertyInfoAll } from "./PropertyInfo";
import MdcResponsiveColumnSettings from "sap/ui/mdc/table/ResponsiveColumnSettings";

type Key_Label_Path = Pick<PropertyInfo, "key" | "label" | "path">;

export const createKeyLabelPath = (key: string): Key_Label_Path => {
    return {
        key,
        label: key,
        path: key
    };
};

export const createMdcColumn = (id: string, propertyInfo: ProductPropertyInfoAll): MdcColumn => {
    return new MdcColumn(id,{
        propertyKey: propertyInfo.key,
        header: propertyInfo.label,
        template: new Text({
            text: {
                path: propertyInfo.path,
                type: propertyInfo.dataType
            }
        }),
        extendedSettings: new MdcResponsiveColumnSettings({
            importance: propertyInfo.importance || "Medium"
        })
    });
};