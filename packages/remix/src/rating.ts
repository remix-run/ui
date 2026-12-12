import { rating as ratingPrimitive } from "@ui-sdk/core/rating"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Pick a score from a row of stars, whole or half, with a preview as the pointer moves over them.
 * @experimental
 */
const createRating = /* @__PURE__ */ createPrimitiveFactory(ratingPrimitive)

export { createRating }
export { createRatingController, ratingItemValues } from "@ui-sdk/core/rating"
export type {
  RatingApi,
  RatingChangeOptions,
  RatingController,
  RatingItemProps,
  RatingItemState,
  RatingOptions,
  RatingPrimitive,
  RatingState,
  RatingValueChangeReason,
} from "@ui-sdk/core/rating"
