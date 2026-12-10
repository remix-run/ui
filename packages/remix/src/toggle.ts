import { toggle as togglePrimitive, toggleGroup as toggleGroupPrimitive } from "@ui-sdk/core/toggle"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(togglePrimitive)

export const { Context, root, icon, Present, State, useHandle } = parts

const groupParts = /* @__PURE__ */ createMixins(toggleGroupPrimitive)
export const GroupContext = groupParts.Context
export const groupGroup = groupParts.group
export const GroupPresent = groupParts.Present
export const GroupState = groupParts.State
export const useGroupHandle = groupParts.useHandle

export { createToggleController, createToggleGroupController } from "@ui-sdk/core/toggle"
export type * from "@ui-sdk/core/toggle"
