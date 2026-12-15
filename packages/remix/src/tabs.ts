import { tabs as tabsPrimitive } from "@ui-sdk/core/tabs"
import { tabsIndicator, tabsItemIcons } from "@ui-sdk/core/renderer"
import { bindPrimitive } from "./use-primitive"

/**
 * Switch between related panels with one tab selected at a time.
 * @experimental
 */
const createTabs = /* @__PURE__ */ bindPrimitive(tabsPrimitive, {
  parts: {
    tab: {
      // Pre-register tabs so the first tab auto-selects before panels render on SSR.
      prepare(props, _, instance) {
        instance.part("tab", props, true)
      },
    },
  },
  children: { tab: { icon: "tab-icon" } },
  features: [tabsIndicator, tabsItemIcons],
})

export { createTabs }
export { createTabsController } from "@ui-sdk/core/tabs"
export type {
  TabsApi,
  TabsChangeOptions,
  TabsController,
  TabsDirection,
  TabsIndicatorProps,
  TabsIndicatorState,
  TabsListState,
  TabsOptions,
  TabsOrientation,
  TabsPanelProps,
  TabsPanelState,
  TabsPrimitive,
  TabsState,
  TabsTabIconProps,
  TabsTabIconState,
  TabsTabProps,
  TabsTabState,
  TabsValueChangeReason,
} from "@ui-sdk/core/tabs"
