import { select as selectPrimitive } from "@ui-sdk/core/select"
import {
  selectArrow,
  selectClear,
  selectEmpty,
  selectItemIcons,
  selectItemIndicator,
  selectItemText,
  selectSearch,
  selectSelectAll,
  selectStatus,
} from "@ui-sdk/core/renderer"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createSelect = /* @__PURE__ */ createPrimitiveFactory(selectPrimitive, {
  features: [
    selectArrow,
    selectClear,
    selectEmpty,
    selectItemIcons,
    selectItemIndicator,
    selectItemText,
    selectSearch,
    selectSelectAll,
    selectStatus,
  ],
})

export { createSelect }
export { createSelectController } from "@ui-sdk/core/select"
export type * from "@ui-sdk/core/select"
