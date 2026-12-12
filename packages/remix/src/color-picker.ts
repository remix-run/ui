import { colorPicker as colorPickerPrimitive } from "@ui-sdk/core/color-picker"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Choose a color by dragging across an area and along sliders, typing any CSS color, or picking a preset.
 * @experimental
 */
const createColorPicker =
  /* @__PURE__ */ createPrimitiveFactory(colorPickerPrimitive)

export { createColorPicker }
export { createColorPickerController } from "@ui-sdk/core/color-picker"
export type {
  Color,
  ColorChannel,
  ColorFormat,
  ColorGamut,
  ColorPickerApi,
  ColorPickerAreaProps,
  ColorPickerChangeOptions,
  ColorPickerChannelInputProps,
  ColorPickerController,
  ColorPickerOptions,
  ColorPickerPrimitive,
  ColorPickerSliderProps,
  ColorPickerSliderState,
  ColorPickerSpace,
  ColorPickerState,
  ColorPickerSwatchItemProps,
  ColorPickerSwatchItemState,
  ColorPickerValueChangeDetails,
  ColorPickerValueChangeReason,
  ColorPickerValueCommitDetails,
} from "@ui-sdk/core/color-picker"
