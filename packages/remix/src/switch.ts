import { switchPrimitive } from "@ui-sdk/core/switch"
import { withFieldOptions } from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Turn a setting on or off.
 * @experimental
 */
const createSwitch = /* @__PURE__ */ bindPrimitive(switchPrimitive, {
  parts: { root: { fieldControl: true } },
  formInput: "input",
  setup: withFieldOptions,
})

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
