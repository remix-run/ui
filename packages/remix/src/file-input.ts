import { fileInput as fileInputPrimitive } from "@ui-sdk/core/file-input"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Choose, drop, or paste files, validate them, and submit them with a form.
 * @experimental
 */
const createFileInput =
  /* @__PURE__ */ createPrimitiveFactory(fileInputPrimitive)

export { createFileInput }
export {
  createFileInputController,
  formatFileSize,
  relativePath,
} from "@ui-sdk/core/file-input"
export type {
  FileInputApi,
  FileInputChange,
  FileInputChangeOptions,
  FileInputController,
  FileInputDropzoneProps,
  FileInputDropzoneState,
  FileInputDropzoneTarget,
  FileInputItemProps,
  FileInputItemRemoveState,
  FileInputItemState,
  FileInputOptions,
  FileInputPasteTarget,
  FileInputPrimitive,
  FileInputState,
  FileInputTriggerProps,
  FileInputValueChangeDetails,
  FileInputValueChangeReason,
  FileLike,
  FileRejection,
  FileRejectionReason,
  FileRules,
} from "@ui-sdk/core/file-input"
