import { triggerMenu as triggerMenuPrimitive } from "@ui-sdk/core/trigger-menu"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createTriggerMenu = /* @__PURE__ */ createPrimitiveFactory(triggerMenuPrimitive)

export { createTriggerMenu }
export { createTriggerMenuController, textFieldAdapter } from "@ui-sdk/core/trigger-menu"
export type * from "@ui-sdk/core/trigger-menu"
