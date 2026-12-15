import { scrollArea as scrollAreaPrimitive } from "@ui-sdk/core/scroll-area"
import { bindPrimitive, type PartConfig } from "./use-primitive"

const oriented: PartConfig = {
  prepare(props) {
    props.id ??= String(props.orientation ?? "vertical")
  },
}

/**
 * Add styled scrollbars, edge indicators, and follow-to-end behavior to native scrolling.
 * @experimental
 */
const createScrollArea = /* @__PURE__ */ bindPrimitive(scrollAreaPrimitive, {
  parts: {
    scrollbar: oriented,
    thumb: oriented,
  },
  children: { scrollbar: { thumb: "thumb" } },
})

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
