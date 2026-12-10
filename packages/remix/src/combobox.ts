import { combobox as comboboxPrimitive } from "@ui-sdk/core/combobox"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createCombobox = /* @__PURE__ */ createPrimitiveFactory(comboboxPrimitive)

export { createCombobox }
export { createComboboxController } from "@ui-sdk/core/combobox"
export type * from "@ui-sdk/core/combobox"
