import { alertDialog as alertDialogPrimitive } from "@ui-sdk/core/alert-dialog"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createAlertDialog = /* @__PURE__ */ createPrimitiveFactory(alertDialogPrimitive)

export { createAlertDialog }
export { confirm, createAlertDialogController, createConfirm } from "@ui-sdk/core/alert-dialog"
export type * from "@ui-sdk/core/alert-dialog"
