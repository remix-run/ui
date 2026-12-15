import { fileInput as fileInputPrimitive } from "@ui-sdk/core/file-input"
import { fileKey } from "@ui-sdk/core/renderer"
import { withFieldOptions } from "./context"
import { bindPrimitive, type PartConfig } from "./use-primitive"

const filePart: PartConfig = {
  prepare(props) {
    if (
      props.value === undefined &&
      props.file &&
      typeof props.file === "object"
    ) {
      props.value = fileKey(props.file)
    }
  },
}

type FileInputWithOptionalValue = typeof fileInputPrimitive & {
  partProps: {
    item: { value?: string }
    "item-remove": { value?: string }
  }
}

/**
 * Choose, drop, or paste files, validate them, and submit them with a form.
 * @experimental
 */
const createFileInput = /* @__PURE__ */ bindPrimitive(
  fileInputPrimitive as FileInputWithOptionalValue,
  {
    parts: {
      trigger: { fieldControl: true },
      item: filePart,
      "item-remove": filePart,
    },
    children: { item: { remove: "item-remove" } },
    formInput: "input",
    setup: withFieldOptions,
  }
)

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
