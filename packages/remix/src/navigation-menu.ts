import { navigationMenu as navigationMenuPrimitive } from "@ui-sdk/core/navigation-menu"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(navigationMenuPrimitive)

export const { Context, root, list, item, trigger, content, link, linkIcon, viewport, indicator, Present, State, useHandle } = parts

export { createNavigationMenuController } from "@ui-sdk/core/navigation-menu"
export type * from "@ui-sdk/core/navigation-menu"
