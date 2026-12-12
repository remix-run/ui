import { scrollArea as scrollAreaPrimitive } from "@ui-sdk/core/scroll-area"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Add styled scrollbars, edge indicators, and follow-to-end behavior to native scrolling.
 * @experimental
 */
const createScrollArea =
  /* @__PURE__ */ createPrimitiveFactory(scrollAreaPrimitive)

export { createScrollArea }
export { createScrollAreaController } from "@ui-sdk/core/scroll-area"
export type {
  ScrollAreaController,
  ScrollAreaOptions,
  ScrollAreaPrimitive,
  ScrollAreaScrollOptions,
  ScrollAreaScrollToEndState,
  ScrollAreaScrollbarProps,
  ScrollAreaScrollbarState,
  ScrollAreaState,
  ScrollAreaThumbState,
  ScrollAreaType,
} from "@ui-sdk/core/scroll-area"
