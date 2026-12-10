import { input as inputPrimitive, inputGroup as inputGroupPrimitive } from "@ui-sdk/core/input"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(inputPrimitive)

export const { Context, root, Present, State, useHandle } = parts

const groupParts = /* @__PURE__ */ createMixins(inputGroupPrimitive)
export const GroupContext = groupParts.Context
export const groupGroup = groupParts.group
export const groupClear = groupParts.clear
export const GroupPresent = groupParts.Present
export const GroupState = groupParts.State
export const useGroupHandle = groupParts.useHandle

export { createInputController } from "@ui-sdk/core/input"
export type * from "@ui-sdk/core/input"
