import { dialog as dialogPrimitive } from "@ui-sdk/core/dialog"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createDialog = /* @__PURE__ */ createPrimitiveFactory(dialogPrimitive)

export { createDialog }
export { confirm, createAlertDialogController, createConfirm, createDialogController, dialogPreset } from "@ui-sdk/core/dialog"
export type * from "@ui-sdk/core/dialog"
