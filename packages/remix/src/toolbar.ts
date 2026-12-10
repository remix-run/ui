import { toolbar as toolbarPrimitive } from "@ui-sdk/core/toolbar"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createToolbar = /* @__PURE__ */ createPrimitiveFactory(toolbarPrimitive)

export { createToolbar }
export { createToolbarController } from "@ui-sdk/core/toolbar"
export type * from "@ui-sdk/core/toolbar"
