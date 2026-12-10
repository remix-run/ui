import { command as commandPrimitive } from "@ui-sdk/core/command"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(commandPrimitive)

export const { Context, root, input, list, item, itemText, itemIcon, group, groupLabel, separator, empty, status, page, shortcut, Present, State, useHandle } = parts

export { createCommandController } from "@ui-sdk/core/command"
export type * from "@ui-sdk/core/command"
