import { field as fieldPrimitive, fieldGroup as fieldGroupPrimitive, fieldSet as fieldSetPrimitive } from "@ui-sdk/core/field"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(fieldPrimitive)

export const { Context, root, label, description, error, control, Present, State, useHandle } = parts

const groupParts = /* @__PURE__ */ createMixins(fieldGroupPrimitive)
export const GroupContext = groupParts.Context
export const groupGroup = groupParts.group
export const GroupPresent = groupParts.Present
export const GroupState = groupParts.State
export const useGroupHandle = groupParts.useHandle

const setParts = /* @__PURE__ */ createMixins(fieldSetPrimitive)
export const SetContext = setParts.Context
export const setSet = setParts.set
export const setLegend = setParts.legend
export const setDescription = setParts.description
export const SetPresent = setParts.Present
export const SetState = setParts.State
export const useSetHandle = setParts.useHandle
export type * from "@ui-sdk/core/field"
