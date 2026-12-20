import { PropertyInfo } from "sap/ui/mdc/util/PropertyHelper";
import MdcColumn from "sap/ui/mdc/table/Column";
import Text from "sap/m/Text";
import MdcResponsiveColumnSettings from "sap/ui/mdc/table/ResponsiveColumnSettings";
import { PropertyInfo as TablePropertyInfo } from "sap/ui/mdc/Table";
import { PropertyInfo as FilterBarPropertyInfo } from "sap/ui/mdc/FilterBar";

export type AdditionalTablePropertyInfo = {
    importance?: "High" | "Medium" | "Low";
};

export type TablePropertyInfoAll = TablePropertyInfo & AdditionalTablePropertyInfo;

export const createKeyLabelPath = <K extends string>(key: K) => {
    return {
        key,
        label: key,
        path: key
    };
};




export const extractTablePropertyInfo = (
    propertyInfo:
        TablePropertyInfo
        & FilterBarPropertyInfo
): TablePropertyInfo => {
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

export const extractFilterBarPropertyInfo = (
    propertyInfo:
        TablePropertyInfo
        & FilterBarPropertyInfo
): FilterBarPropertyInfo => {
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
                type: propertyInfo.dataType
            }
        }),
        extendedSettings: new MdcResponsiveColumnSettings({
            importance: propertyInfo.importance || "Medium"
        })
    });
};