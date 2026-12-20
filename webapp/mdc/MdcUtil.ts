import MdcColumn from "sap/ui/mdc/table/Column";
import Text from "sap/m/Text";
import MdcResponsiveColumnSettings from "sap/ui/mdc/table/ResponsiveColumnSettings";
import { PropertyInfo as TablePropertyInfo } from "sap/ui/mdc/Table";
import { PropertyInfo as FilterBarPropertyInfo } from "sap/ui/mdc/FilterBar";
import { Priority } from "sap/ui/core/library";
import ODataString from "sap/ui/model/odata/type/String";
import ODataInt, { IntTypeFormatOptions as ODataIntTypeFormatOptions } from "sap/ui/model/odata/type/Int";
import ODataDecimal, { DecimalTypeFormatOptions as ODataDecimalTypeFormatOptions } from "sap/ui/model/odata/type/Decimal";
import ODataBoolean from "sap/ui/model/odata/type/Boolean";
import MdcFilterField from "sap/ui/mdc/FilterField";
import ConditionsType from "sap/ui/mdc/field/ConditionsType";
import Select from "sap/m/Select";
import Item from "sap/ui/core/Item";
import ComboBox from "sap/m/ComboBox";
import ValidateException from "sap/ui/model/ValidateException";
export type AdditionalTablePropertyInfo = {
    importance?: Priority | keyof typeof Priority;
};

export type NarrowDatatype = 
|{ dataType: `sap.ui.model.odata.type.String`, 
    formatOptions?: ConstructorParameters<typeof ODataString>[0],
    constraints?: ConstructorParameters<typeof ODataString>[1] 
}
|{ dataType: `sap.ui.model.odata.type.${"Int16" | "Int32" | "Int64"}`, 
    formatOptions?: ODataIntTypeFormatOptions,
    constraints?: ConstructorParameters<typeof ODataInt>[1] 
}
|{ dataType: `sap.ui.model.odata.type.Decimal`, 
    formatOptions?: ODataDecimalTypeFormatOptions,
    constraints?: ConstructorParameters<typeof ODataDecimal>[1] 
}
|{ dataType: `sap.ui.model.odata.type.Boolean`, 
    formatOptions?: ConstructorParameters<typeof ODataBoolean>[0],
    constraints?: ConstructorParameters<typeof ODataBoolean>[1] 
}
;

export type TablePropertyInfoAll = TablePropertyInfo & NarrowDatatype & AdditionalTablePropertyInfo;
export type FilterBarPropertyInfoAll = FilterBarPropertyInfo & NarrowDatatype & AdditionalTablePropertyInfo;

export const createKeyLabelPath = <K extends string>(key: K) => {
    return {
        key,
        label: key,
        path: key
    };
};

export const extractTablePropertyInfo = (propertyInfo: TablePropertyInfo): TablePropertyInfo => {
    return {
        key: propertyInfo.key,
        label: propertyInfo.label,
        dataType: propertyInfo.dataType,
        caseSensitive: propertyInfo.caseSensitive,
        clipboardSettings: propertyInfo.clipboardSettings,
        constraints: propertyInfo.constraints,
        formatOptions: propertyInfo.formatOptions,
        groupable: propertyInfo.groupable,
        exportSettings: propertyInfo.exportSettings,
        filterable: propertyInfo.filterable,
        group: propertyInfo.group,
        groupLabel: propertyInfo.groupLabel,
        isKey: propertyInfo.isKey,
        maxConditions: propertyInfo.maxConditions,
        path: propertyInfo.path,
        sortable: propertyInfo.sortable,
        unit: propertyInfo.unit,
        visible: propertyInfo.visible,
        text: propertyInfo.text,
        tooltip: propertyInfo.tooltip,
        visualSettings: propertyInfo.visualSettings
    }
}

export const extractFilterBarPropertyInfo = (propertyInfo: FilterBarPropertyInfo): FilterBarPropertyInfo => {
    return {
        key: propertyInfo.key,
        label: propertyInfo.label,
        dataType: propertyInfo.dataType,
        caseSensitive: propertyInfo.caseSensitive,
        constraints: propertyInfo.constraints,
        formatOptions: propertyInfo.formatOptions,
        group: propertyInfo.group,
        groupLabel: propertyInfo.groupLabel,
        maxConditions: propertyInfo.maxConditions,
        hiddenFilter: propertyInfo.hiddenFilter,
        path: propertyInfo.path,
        required: propertyInfo.required,
        visible: propertyInfo.visible,
        tooltip: propertyInfo.tooltip,
    }
}

export const createMdcColumn = (id: string, propertyInfo: TablePropertyInfoAll): MdcColumn => {
    return new MdcColumn(id, {
        propertyKey: propertyInfo.key,
        header: propertyInfo.label,
        template: new Text({
            text: {
                path: propertyInfo.path,
                type: propertyInfo.dataType,
                formatOptions: propertyInfo.formatOptions,
                constraints: propertyInfo.constraints
            }
        }),
        extendedSettings: new MdcResponsiveColumnSettings({
            importance: propertyInfo.importance || "None"
        })
    });
};