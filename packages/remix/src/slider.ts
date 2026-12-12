import { slider as sliderPrimitive } from "@ui-sdk/core/slider"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Adjust a number or a range with draggable thumbs and keyboard controls.
 * @experimental
 */
const createSlider = /* @__PURE__ */ createPrimitiveFactory(sliderPrimitive)

export { createSlider }
export { createSliderController } from "@ui-sdk/core/slider"
export type {
  NumberFormat,
  SliderApi,
  SliderChangeOptions,
  SliderController,
  SliderOptions,
  SliderPrimitive,
  SliderState,
  SliderThumbProps,
  SliderThumbState,
  SliderValueChangeDetails,
  SliderValueChangeReason,
  SliderValueCommitDetails,
  SliderValueState,
} from "@ui-sdk/core/slider"
