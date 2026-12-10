import { menu as menuPrimitive } from "@ui-sdk/core/menu"
import {
  menuArrow,
  menuCheckable,
  menuContextTrigger,
  menuItemIcons,
} from "@ui-sdk/core/renderer"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createMenu = /* @__PURE__ */ createPrimitiveFactory(menuPrimitive, {
  features: [menuArrow, menuCheckable, menuContextTrigger, menuItemIcons],
})

export { createMenu }
export { createMenuController } from "@ui-sdk/core/menu"
export type * from "@ui-sdk/core/menu"
