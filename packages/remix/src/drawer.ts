import { drawer as drawerPrimitive } from "@ui-sdk/core/drawer"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createDrawer = /* @__PURE__ */ createPrimitiveFactory(drawerPrimitive)

export { createDrawer }
export { createDrawerController, sheetPhysics } from "@ui-sdk/core/drawer"
export type * from "@ui-sdk/core/drawer"
