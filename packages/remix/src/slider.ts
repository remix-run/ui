import { slider as sliderPrimitive } from "@ui-sdk/core/slider"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"

function isRange(instance: { get(): object }) {
  const value = (instance.get() as { value?: unknown }).value
  return Array.isArray(value) && value.length > 1
}

/**
 * Adjust a number or a range with draggable thumbs and keyboard controls.
 * @experimental
 */
const createSlider = /* @__PURE__ */ bindPrimitive(sliderPrimitive, {
  parts: {
    root: { fieldControl: (_, instance) => isRange(instance) },
    thumb: { idFrom: "index" },
    "thumb-input": {
      idFrom: "index",
      fieldControl: (_, instance) => !isRange(instance),
    },
  },
  children: { thumb: { input: "thumb-input" } },
  formInput: "input",
  setup: withFieldOptions,
})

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
