import { imageCropper as imageCropperPrimitive } from "@ui-sdk/core/image-cropper"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createImageCropper = /* @__PURE__ */ createPrimitiveFactory(imageCropperPrimitive)

export { createImageCropper }
export { createImageCropperController } from "@ui-sdk/core/image-cropper"
export type * from "@ui-sdk/core/image-cropper"
