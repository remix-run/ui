import { autocomplete as autocompletePrimitive } from "@ui-sdk/core/autocomplete"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createAutocomplete = /* @__PURE__ */ createPrimitiveFactory(autocompletePrimitive)

export { createAutocomplete }
export { createAutocompleteController } from "@ui-sdk/core/autocomplete"
export type * from "@ui-sdk/core/autocomplete"
