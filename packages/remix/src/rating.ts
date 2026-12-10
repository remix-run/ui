import { rating as ratingPrimitive } from "@ui-sdk/core/rating"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(ratingPrimitive)

export const { Context, root, item, radio, input, Present, State, useHandle } = parts

export { createRatingController, ratingItemValues } from "@ui-sdk/core/rating"
export type * from "@ui-sdk/core/rating"
