import { meter as meterPrimitive } from "@ui-sdk/core/meter"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Show a measurement within a known range, such as storage used or an account quota.
 * @experimental
 */
const createMeter = /* @__PURE__ */ createPrimitiveFactory(meterPrimitive)

export { createMeter }
export type {
  MeterLabelDetails,
  MeterOptions,
  MeterPrimitive,
  MeterState,
  MeterValueState,
  NumberFormat,
} from "@ui-sdk/core/meter"
