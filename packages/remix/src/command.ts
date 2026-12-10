import { command as commandPrimitive } from "@ui-sdk/core/command"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createCommand = /* @__PURE__ */ createPrimitiveFactory(commandPrimitive)

export { createCommand }
export { createCommandController } from "@ui-sdk/core/command"
export type * from "@ui-sdk/core/command"
