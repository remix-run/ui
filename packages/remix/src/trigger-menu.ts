import { triggerMenu as triggerMenuPrimitive } from "@ui-sdk/core/trigger-menu"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(triggerMenuPrimitive)

export const { Context, input, content, list, item, itemIcon, group, groupLabel, separator, empty, status, hint, Present, State, useHandle } = parts

export { createTriggerMenuController, textFieldAdapter } from "@ui-sdk/core/trigger-menu"
export type * from "@ui-sdk/core/trigger-menu"
