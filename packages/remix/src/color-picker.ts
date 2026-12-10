import { colorPicker as colorPickerPrimitive } from "@ui-sdk/core/color-picker"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(colorPickerPrimitive)

export const { Context, root, area, areaThumb, areaCanvas, slider, sliderThumb, input, channelInput, swatch, eyeDropper, swatches, swatchItem, hiddenInput, Present, State, useHandle } = parts

export { createColorPickerController } from "@ui-sdk/core/color-picker"
export type * from "@ui-sdk/core/color-picker"
