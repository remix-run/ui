import { dialog as dialogPrimitive } from "@ui-sdk/core/dialog"
import { createPopupContext } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Open a focused task over the page.
 * @experimental
 */
const createDialog = /* @__PURE__ */ bindPrimitive(dialogPrimitive, {
  parts: {
    trigger: { toolbarItem: "button" },
    content: { popup: true },
    viewport: {
      prepare(props) {
        props.placed ??= true
      },
      passthrough: (props) => !props.placed,
    },
  },
  context: createPopupContext,
})

export { createDialog }
export { createDialogController } from "@ui-sdk/core/dialog"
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
  DialogApi,
  DialogBackdropState,
  DialogCloseActionDetails,
  DialogCloseProps,
  DialogCloseState,
  DialogContentProps,
  DialogContentState,
  DialogController,
  DialogDismissAttemptDetails,
  DialogDismissReason,
  DialogFinalFocus,
  DialogInitialFocus,
  DialogOpenChangeDetails,
  DialogOpenChangeReason,
  DialogOptions,
  DialogPayloadChangeReason,
  DialogPrimitive,
  DialogSharedOptions,
  DialogShortcutProps,
  DialogShortcutState,
  DialogTriggerProps,
  DialogTriggerState,
  DialogViewportProps,
  DialogViewportState,
} from "@ui-sdk/core/dialog"
