import { fileInput as fileInputPrimitive } from "@ui-sdk/core/file-input"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(fileInputPrimitive)

export const { Context, root, input, trigger, dropzone, list, item, itemRemove, Present, State, useHandle } = parts

export { createFileInputController, formatFileSize, relativePath } from "@ui-sdk/core/file-input"
export type * from "@ui-sdk/core/file-input"
