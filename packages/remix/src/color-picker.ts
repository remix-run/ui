import { colorPicker as colorPickerPrimitive } from "@ui-sdk/core/color-picker"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Choose a color by dragging across an area and along sliders, typing any CSS color, or picking a preset.
 * @experimental
 */
const createColorPicker = /* @__PURE__ */ bindPrimitive(colorPickerPrimitive, {
  parts: {
    root: { fieldControl: true },
    "slider-thumb": { idFrom: "channel" },
  },
  children: {
    area: { thumb: "area-thumb", canvas: "area-canvas" },
    slider: { thumb: "slider-thumb" },
  },
  formInput: "hidden-input",
  setup: withFieldOptions,
})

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
