import { separator as separatorPrimitive } from "@ui-sdk/core/separator"
import { bindPrimitive } from "./use-primitive"

/**
 * Divide groups of content with a horizontal or vertical line.
 * @experimental
 */
const createSeparator = /* @__PURE__ */ bindPrimitive(separatorPrimitive)

export { createSeparator }
export type {
  SeparatorOptions,
  SeparatorOrientation,
  SeparatorPrimitive,
  SeparatorState,
} from "@ui-sdk/core/separator"
