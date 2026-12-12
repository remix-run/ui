import { switchPrimitive as switchPrimitivePrimitive } from "@ui-sdk/core/switch"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Turn a setting on or off.
 * @experimental
 */
const createSwitch = /* @__PURE__ */ createPrimitiveFactory(
  switchPrimitivePrimitive
)

export { createSwitch }
export { createSwitchController } from "@ui-sdk/core/switch"
export type {
  SwitchApi,
  SwitchCheckedChangeReason,
  SwitchController,
  SwitchOptions,
  SwitchPrimitive,
  SwitchState,
  SwitchThumbState,
} from "@ui-sdk/core/switch"
