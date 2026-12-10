import { dialog as dialogPrimitive } from "@ui-sdk/core/dialog"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(dialogPrimitive)

export const { Context, trigger, backdrop, content, title, description, close, shortcut, viewport, Present, State, useHandle } = parts

export { confirm, createAlertDialogController, createConfirm, createDialogController, dialogPreset } from "@ui-sdk/core/dialog"
export type * from "@ui-sdk/core/dialog"
