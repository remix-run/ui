import { combobox as comboboxPrimitive } from "@ui-sdk/core/combobox"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(comboboxPrimitive)

export const { Context, root, label, input, content, viewport, header, list, item, group, groupLabel, separator, formInput, valueInput, Present, State, useHandle } = parts

export { createComboboxController } from "@ui-sdk/core/combobox"
export type * from "@ui-sdk/core/combobox"
