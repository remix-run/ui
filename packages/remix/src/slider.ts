import { slider as sliderPrimitive } from "@ui-sdk/core/slider"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createSlider = /* @__PURE__ */ createPrimitiveFactory(sliderPrimitive)

export { createSlider }
export { createSliderController } from "@ui-sdk/core/slider"
export type * from "@ui-sdk/core/slider"
