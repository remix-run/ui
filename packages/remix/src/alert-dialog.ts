import { alertDialog as alertDialogPrimitive } from "@ui-sdk/core/alert-dialog"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Ask someone to confirm an action before you continue.
 * @experimental
 */
const createAlertDialog =
  /* @__PURE__ */ createPrimitiveFactory(alertDialogPrimitive)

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
