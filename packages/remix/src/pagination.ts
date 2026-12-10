import { pagination as paginationPrimitive } from "@ui-sdk/core/pagination"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createPagination = /* @__PURE__ */ createPrimitiveFactory(paginationPrimitive)

export { createPagination }
export { createPaginationController, paginationRange } from "@ui-sdk/core/pagination"
export type * from "@ui-sdk/core/pagination"
