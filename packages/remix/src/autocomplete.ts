import { autocomplete as autocompletePrimitive } from "@ui-sdk/core/autocomplete"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(autocompletePrimitive)

export const { Context, label, input, trigger, clear, content, viewport, header, list, item, itemText, itemIcon, group, groupLabel, separator, empty, status, arrow, Present, State, useHandle } = parts

export { createAutocompleteController } from "@ui-sdk/core/autocomplete"
export type * from "@ui-sdk/core/autocomplete"
