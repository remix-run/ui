import { checkbox as checkboxPrimitive, checkboxGroup as checkboxGroupPrimitive } from "@ui-sdk/core/checkbox"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(checkboxPrimitive)

export const { Context, root, input, indicator, Present, State, useHandle } = parts

const groupParts = /* @__PURE__ */ createMixins(checkboxGroupPrimitive)
export const GroupContext = groupParts.Context
export const groupGroup = groupParts.group
export const groupGroupInput = groupParts.groupInput
export const GroupPresent = groupParts.Present
export const GroupState = groupParts.State
export const useGroupHandle = groupParts.useHandle

export { createCheckboxController, createCheckboxGroupController } from "@ui-sdk/core/checkbox"
export type * from "@ui-sdk/core/checkbox"
