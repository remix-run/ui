import { select as selectPrimitive } from "@ui-sdk/core/select"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createSelect = /* @__PURE__ */ createPrimitiveFactory(selectPrimitive)

export { createSelect }
export { createSelectController } from "@ui-sdk/core/select"
export type * from "@ui-sdk/core/select"
