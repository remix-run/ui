import {
  toggle as togglePrimitive,
  toggleGroup as toggleGroupPrimitive,
} from "@ui-sdk/core/toggle"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createToggle = /* @__PURE__ */ createPrimitiveFactory(togglePrimitive)
const createToggleGroup = /* @__PURE__ */ createPrimitiveFactory(
  toggleGroupPrimitive
)

export { createToggle, createToggleGroup }
export {
  createToggleController,
  createToggleGroupController,
} from "@ui-sdk/core/toggle"
export type * from "@ui-sdk/core/toggle"
