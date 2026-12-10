import { tabs as tabsPrimitive } from "@ui-sdk/core/tabs"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createTabs = /* @__PURE__ */ createPrimitiveFactory(tabsPrimitive)

export { createTabs }
export { createTabsController } from "@ui-sdk/core/tabs"
export type * from "@ui-sdk/core/tabs"
