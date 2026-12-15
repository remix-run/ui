import { collapsible as collapsiblePrimitive } from "@ui-sdk/core/collapsible"
import { bindPrimitive } from "./use-primitive"

/**
 * Show and hide a panel, preserve its contents, and animate its height.
 * @experimental
 */
const createCollapsible = /* @__PURE__ */ bindPrimitive(collapsiblePrimitive)

export { createCollapsible }
export { createCollapsibleController } from "@ui-sdk/core/collapsible"
export type {
  CollapsibleApi,
  CollapsibleChangeOptions,
  CollapsibleController,
  CollapsibleOpenChangeReason,
  CollapsibleOptions,
  CollapsiblePanelProps,
  CollapsiblePanelState,
  CollapsiblePrimitive,
  CollapsibleState,
  CollapsibleTriggerProps,
  CollapsibleTriggerState,
} from "@ui-sdk/core/collapsible"
