import { switchPrimitive as switchPrimitivePrimitive } from "@ui-sdk/core/switch"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createSwitch = /* @__PURE__ */ createPrimitiveFactory(switchPrimitivePrimitive)

export { createSwitch }
export { createSwitchController } from "@ui-sdk/core/switch"
export type * from "@ui-sdk/core/switch"
