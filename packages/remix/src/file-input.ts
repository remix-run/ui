import { fileInput as fileInputPrimitive } from "@ui-sdk/core/file-input"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createFileInput = /* @__PURE__ */ createPrimitiveFactory(fileInputPrimitive)

export { createFileInput }
export { createFileInputController, formatFileSize, relativePath } from "@ui-sdk/core/file-input"
export type * from "@ui-sdk/core/file-input"
