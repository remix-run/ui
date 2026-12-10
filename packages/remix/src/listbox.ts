import { listbox as listboxPrimitive } from "@ui-sdk/core/listbox"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(listboxPrimitive)

export const { Context, root, item, itemIndicator, itemIcon, group, groupLabel, separator, formInput, valueInput, Present, State, useHandle } = parts

export { createListboxController } from "@ui-sdk/core/listbox"
export type * from "@ui-sdk/core/listbox"
