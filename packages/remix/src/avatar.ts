import { avatar as avatarPrimitive } from "@ui-sdk/core/avatar"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createAvatar = /* @__PURE__ */ createPrimitiveFactory(avatarPrimitive)

export { createAvatar }
export type * from "@ui-sdk/core/avatar"
