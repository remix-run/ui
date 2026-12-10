import { resizable as resizablePrimitive } from "@ui-sdk/core/resizable"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(resizablePrimitive)

export const { Context, root, panel, handle, Present, State, useHandle } = parts

export { createResizableController, resizableStorageKey } from "@ui-sdk/core/resizable"
export type * from "@ui-sdk/core/resizable"
