import { resizable as resizablePrimitive } from "@ui-sdk/core/resizable"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createResizable = /* @__PURE__ */ createPrimitiveFactory(resizablePrimitive)

export { createResizable }
export { createResizableController, resizableStorageKey } from "@ui-sdk/core/resizable"
export type * from "@ui-sdk/core/resizable"
