import { progress as progressPrimitive } from "@ui-sdk/core/progress"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createProgress = /* @__PURE__ */ createPrimitiveFactory(progressPrimitive)

export { createProgress }
export type * from "@ui-sdk/core/progress"
