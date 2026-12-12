import { avatar as avatarPrimitive } from "@ui-sdk/core/avatar"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Show an image with a fallback while it loads or if it fails.
 * @experimental
 */
const createAvatar = /* @__PURE__ */ createPrimitiveFactory(avatarPrimitive)

export { createAvatar }
export type {
  AvatarFallbackProps,
  AvatarLoadingStatus,
  AvatarLoadingStatusChangeReason,
  AvatarOptions,
  AvatarPrimitive,
  AvatarState,
} from "@ui-sdk/core/avatar"
