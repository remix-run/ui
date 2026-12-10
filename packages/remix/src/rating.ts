import { rating as ratingPrimitive } from "@ui-sdk/core/rating"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createRating = /* @__PURE__ */ createPrimitiveFactory(ratingPrimitive)

export { createRating }
export { createRatingController, ratingItemValues } from "@ui-sdk/core/rating"
export type * from "@ui-sdk/core/rating"
