import { switchPrimitive as switchPrimitivePrimitive } from "@ui-sdk/core/switch"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(switchPrimitivePrimitive)

export const { Context, root, input, thumb, Present, State, useHandle } = parts

export { createSwitchController } from "@ui-sdk/core/switch"
export type * from "@ui-sdk/core/switch"
