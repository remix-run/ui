import { imageCropper as imageCropperPrimitive } from "@ui-sdk/core/image-cropper"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Choose the part of an image to keep by moving and resizing a selection, or by panning and zooming the image under it.
 * @experimental
 */
const createImageCropper = /* @__PURE__ */ createPrimitiveFactory(
  imageCropperPrimitive
)

export { createImageCropper }
export { createImageCropperController } from "@ui-sdk/core/image-cropper"
export type {
  ImageCrop,
  ImageCropperApi,
  ImageCropperChangeOptions,
  ImageCropperController,
  ImageCropperCropChangeDetails,
  ImageCropperCropChangeReason,
  ImageCropperCropCommitDetails,
  ImageCropperFlipDirection,
  ImageCropperFlipProps,
  ImageCropperHandlePosition,
  ImageCropperHandleProps,
  ImageCropperHandleState,
  ImageCropperMode,
  ImageCropperOptions,
  ImageCropperPrimitive,
  ImageCropperShape,
  ImageCropperState,
  ImageRotation,
} from "@ui-sdk/core/image-cropper"
