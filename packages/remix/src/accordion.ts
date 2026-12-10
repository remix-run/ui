import { accordion as accordionPrimitive } from "@ui-sdk/core/accordion"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(accordionPrimitive)

export const { Context, root, item, header, trigger, panel, Present, State, useHandle } = parts

export { createAccordionController } from "@ui-sdk/core/accordion"
export type * from "@ui-sdk/core/accordion"
