import { select as selectPrimitive } from "@ui-sdk/core/select"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(selectPrimitive)

export const { Context, root, label, trigger, value, content, viewport, item, group, groupLabel, separator, scrollUpArrow, scrollDownArrow, formInput, valueInput, Present, State, useHandle } = parts

export { createSelectController } from "@ui-sdk/core/select"
export type * from "@ui-sdk/core/select"
