import { tabs as tabsPrimitive } from "@ui-sdk/core/tabs"
import { tabsIndicator, tabsItemIcons } from "@ui-sdk/core/renderer"
import { createPrimitiveFactory } from "./use-primitive.tsx"

const createTabs = /* @__PURE__ */ createPrimitiveFactory(tabsPrimitive, {
  features: [tabsIndicator, tabsItemIcons],
})

export { createTabs }
export { createTabsController } from "@ui-sdk/core/tabs"
export type * from "@ui-sdk/core/tabs"
