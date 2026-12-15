import { accordion as accordionPrimitive } from "@ui-sdk/core/accordion"
import { bindPrimitive } from "./use-primitive"

/**
 * Show and hide sections of content from their headings.
 * @experimental
 */
const createAccordion = /* @__PURE__ */ bindPrimitive(accordionPrimitive, {
  children: { item: { header: "header", trigger: "trigger", panel: "panel" } },
})

export { createAccordion }
export { createAccordionController } from "@ui-sdk/core/accordion"
export type {
  AccordionApi,
  AccordionChangeOptions,
  AccordionController,
  AccordionHeaderProps,
  AccordionHeaderState,
  AccordionItemProps,
  AccordionItemState,
  AccordionOptions,
  AccordionPanelProps,
  AccordionPanelState,
  AccordionPrimitive,
  AccordionState,
  AccordionTriggerProps,
  AccordionTriggerState,
  AccordionValueChangeReason,
} from "@ui-sdk/core/accordion"
