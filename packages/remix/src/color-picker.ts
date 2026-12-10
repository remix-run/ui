import { colorPicker as colorPickerPrimitive } from "@ui-sdk/core/color-picker"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createColorPicker = /* @__PURE__ */ createPrimitiveFactory(colorPickerPrimitive)

export { createColorPicker }
export { createColorPickerController } from "@ui-sdk/core/color-picker"
export type * from "@ui-sdk/core/color-picker"
