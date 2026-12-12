import { button as buttonPrimitive } from "@ui-sdk/core/button"
import { createPrimitiveFactory, createRootMixin } from "./use-primitive"

/**
 * Run an action, show that it's working, and keep it reachable when disabled.
 * @experimental
 */
const createButton = /* @__PURE__ */ createPrimitiveFactory(buttonPrimitive)
/**
 * Keep a button focusable while disabled or pending with one mixin.
 * @experimental
 */
const button = /* @__PURE__ */ createRootMixin(buttonPrimitive)

export { button, createButton }
export type {
  ButtonActionDetails,
  ButtonApi,
  ButtonOptions,
  ButtonPrimitive,
  ButtonState,
} from "@ui-sdk/core/button"
