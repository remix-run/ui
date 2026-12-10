import { menubar as menubarPrimitive } from "@ui-sdk/core/menubar"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive.tsx"

const createMenubar = /* @__PURE__ */ createPrimitiveFactory(menubarPrimitive)
const menubar = /* @__PURE__ */ createRootMixin(menubarPrimitive)

export { createMenubar, menubar }
export { createMenubarController } from "@ui-sdk/core/menubar"
export type * from "@ui-sdk/core/menubar"
