import { accordion as accordionPrimitive } from "@ui-sdk/core/accordion"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createAccordion = /* @__PURE__ */ createPrimitiveFactory(accordionPrimitive)

export { createAccordion }
export { createAccordionController } from "@ui-sdk/core/accordion"
export type * from "@ui-sdk/core/accordion"
