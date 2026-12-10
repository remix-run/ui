import { slider as sliderPrimitive } from "@ui-sdk/core/slider"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(sliderPrimitive)

export const { Context, root, control, track, indicator, thumb, thumbInput, value, input, Present, State, useHandle } = parts

export { createSliderController } from "@ui-sdk/core/slider"
export type * from "@ui-sdk/core/slider"
