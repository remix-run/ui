import { carousel as carouselPrimitive } from "@ui-sdk/core/carousel"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createCarousel = /* @__PURE__ */ createPrimitiveFactory(carouselPrimitive)

export { createCarousel }
export { createCarouselController } from "@ui-sdk/core/carousel"
export type * from "@ui-sdk/core/carousel"
