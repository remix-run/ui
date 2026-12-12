import { separator as separatorPrimitive } from "@ui-sdk/core/separator"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive"

/**
 * Divide groups of content with a horizontal or vertical line.
 * @experimental
 */
const createSeparator =
  /* @__PURE__ */ createPrimitiveFactory(separatorPrimitive)
/**
 * Mark a boundary between groups of content.
 * @experimental
 */
const separator = /* @__PURE__ */ createRootMixin(separatorPrimitive)

export { createSeparator, separator }
export type {
  SeparatorOptions,
  SeparatorOrientation,
  SeparatorPrimitive,
  SeparatorState,
} from "@ui-sdk/core/separator"
