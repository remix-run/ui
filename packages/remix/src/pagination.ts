import { pagination as paginationPrimitive } from "@ui-sdk/core/pagination"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Navigate pages with buttons, links, or your router.
 * @experimental
 */
const createPagination =
  /* @__PURE__ */ createPrimitiveFactory(paginationPrimitive)

export { createPagination }
export {
  createPaginationController,
  paginationRange,
} from "@ui-sdk/core/pagination"
export type {
  PaginationChangeOptions,
  PaginationController,
  PaginationLinkProps,
  PaginationLinkState,
  PaginationOptions,
  PaginationPageChangeReason,
  PaginationPrimitive,
  PaginationRangeItem,
  PaginationRangeOptions,
  PaginationState,
  PaginationStepState,
} from "@ui-sdk/core/pagination"
