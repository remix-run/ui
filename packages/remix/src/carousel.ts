import { carousel as carouselPrimitive } from "@ui-sdk/core/carousel"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(carouselPrimitive)

export const { Context, root, viewport, content, item, previous, next, indicatorGroup, indicator, playToggle, Present, State, useHandle } = parts

export { createCarouselController } from "@ui-sdk/core/carousel"
export type * from "@ui-sdk/core/carousel"
