import { separator as separatorPrimitive } from "@ui-sdk/core/separator"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive.tsx"

const createSeparator = /* @__PURE__ */ createPrimitiveFactory(separatorPrimitive)
const separator = /* @__PURE__ */ createRootMixin(separatorPrimitive)

export { createSeparator, separator }
export type * from "@ui-sdk/core/separator"
