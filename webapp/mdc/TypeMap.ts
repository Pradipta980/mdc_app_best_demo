import DefaultTypeMap from "sap/ui/mdc/DefaultTypeMap";
import BaseType from "sap/ui/mdc/enums/BaseType";

const TypeMap = Object.assign({}, DefaultTypeMap);
TypeMap.import(DefaultTypeMap);
TypeMap.set("sap.ui.model.odata.type.Boolean", BaseType.Boolean);

export default TypeMap;