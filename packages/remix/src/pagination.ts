import { pagination as paginationPrimitive } from "@ui-sdk/core/pagination"
import { createMixins } from "./use-primitive.tsx"

const parts = /* @__PURE__ */ createMixins(paginationPrimitive)

export const { Context, root, list, item, link, previous, next, first, last, ellipsis, Present, State, useHandle } = parts

export { createPaginationController, paginationRange } from "@ui-sdk/core/pagination"
export type * from "@ui-sdk/core/pagination"
