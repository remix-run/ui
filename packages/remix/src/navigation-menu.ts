import { navigationMenu as navigationMenuPrimitive } from "@ui-sdk/core/navigation-menu"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createNavigationMenu = /* @__PURE__ */ createPrimitiveFactory(navigationMenuPrimitive)

export { createNavigationMenu }
export { createNavigationMenuController } from "@ui-sdk/core/navigation-menu"
export type * from "@ui-sdk/core/navigation-menu"
