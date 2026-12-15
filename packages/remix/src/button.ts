import { button as buttonPrimitive } from "@ui-sdk/core/button"
import { bindPrimitive } from "./use-primitive"

/**
 * Run an action, show that it's working, and keep it reachable when disabled.
 * @experimental
 */
const createButton = /* @__PURE__ */ bindPrimitive(buttonPrimitive, {
  parts: { root: { toolbarItem: "button" } },
})

export { createButton }
export type {
  ButtonActionDetails,
  ButtonApi,
  ButtonOptions,
  ButtonPrimitive,
  ButtonState,
} from "@ui-sdk/core/button"
