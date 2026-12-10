import { alertDialog as alertDialogPrimitive } from "@ui-sdk/core/alert-dialog"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(alertDialogPrimitive)

export const { Context, trigger, backdrop, content, title, description, close, shortcut, Present, State, useHandle } = parts

export { confirm, createAlertDialogController, createConfirm } from "@ui-sdk/core/alert-dialog"
export type * from "@ui-sdk/core/alert-dialog"
