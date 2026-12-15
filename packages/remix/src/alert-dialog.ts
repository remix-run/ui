import { alertDialog as alertDialogPrimitive } from "@ui-sdk/core/alert-dialog"
import { createPopupContext } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Ask someone to confirm an action before you continue.
 * @experimental
 */
const createAlertDialog = /* @__PURE__ */ bindPrimitive(alertDialogPrimitive, {
  parts: { trigger: { toolbarItem: "button" }, content: { popup: true } },
  context: createPopupContext,
})

export { createAlertDialog }
export {
  confirm,
  createAlertDialogController,
  createConfirm,
} from "@ui-sdk/core/alert-dialog"
export type {
  AlertDialogBackdropState,
  AlertDialogCloseActionDetails,
  AlertDialogCloseProps,
  AlertDialogCloseState,
  AlertDialogContentProps,
  AlertDialogContentState,
  AlertDialogController,
  AlertDialogOpenChangeReason,
  AlertDialogOptions,
  AlertDialogPayloadChangeReason,
  AlertDialogPrimitive,
  AlertDialogShortcutProps,
  AlertDialogShortcutState,
  AlertDialogTriggerProps,
  AlertDialogTriggerState,
  ConfirmEntry,
  ConfirmOptions,
} from "@ui-sdk/core/alert-dialog"
