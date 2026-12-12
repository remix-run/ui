import { accordion as accordionPrimitive } from "@ui-sdk/core/accordion"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Show and hide sections of content from their headings.
 * @experimental
 */
const createAccordion =
  /* @__PURE__ */ createPrimitiveFactory(accordionPrimitive)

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
