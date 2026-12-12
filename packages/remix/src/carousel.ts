import { carousel as carouselPrimitive } from "@ui-sdk/core/carousel"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Page through slides with native scrolling, keyboard controls, and optional rotation.
 * @experimental
 */
const createCarousel = /* @__PURE__ */ createPrimitiveFactory(carouselPrimitive)

export { createCarousel }
export { createCarouselController } from "@ui-sdk/core/carousel"
export type {
  CarouselAlign,
  CarouselApi,
  CarouselContentState,
  CarouselControlProps,
  CarouselController,
  CarouselIndicatorGroupState,
  CarouselIndicatorProps,
  CarouselIndicatorState,
  CarouselItemState,
  CarouselNextState,
  CarouselOptions,
  CarouselOrientation,
  CarouselPageChangeReason,
  CarouselPageOptions,
  CarouselPlayToggleState,
  CarouselPlayingChangeReason,
  CarouselPlayingOptions,
  CarouselPreviousState,
  CarouselPrimitive,
  CarouselSlidesPerPage,
  CarouselState,
  CarouselStepState,
  CarouselViewportState,
} from "@ui-sdk/core/carousel"
