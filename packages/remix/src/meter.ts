import { meter as meterPrimitive } from "@ui-sdk/core/meter"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createMeter = /* @__PURE__ */ createPrimitiveFactory(meterPrimitive)

export { createMeter }
export type * from "@ui-sdk/core/meter"
