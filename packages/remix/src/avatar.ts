import { avatar as avatarPrimitive } from "@ui-sdk/core/avatar"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(avatarPrimitive)

export const { Context, root, image, fallback, Present, State, useHandle } = parts
export type * from "@ui-sdk/core/avatar"
