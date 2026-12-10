import { listbox as listboxPrimitive } from "@ui-sdk/core/listbox"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createListbox = /* @__PURE__ */ createPrimitiveFactory(listboxPrimitive)

export { createListbox }
export { createListboxController } from "@ui-sdk/core/listbox"
export type * from "@ui-sdk/core/listbox"
