import { navigationMenu as navigationMenuPrimitive } from "@ui-sdk/core/navigation-menu"
import {
  createNavigationMenuContext,
  withNavigationMenuContext,
} from "./context"
import { bindPrimitive } from "./use-primitive"

/**
 * Groups site links into panels that open from a row of triggers.
 * @experimental
 */
const createNavigationMenu = /* @__PURE__ */ bindPrimitive(
  navigationMenuPrimitive,
  {
    children: {
      item: { trigger: "trigger", content: "content" },
      link: { icon: "link-icon" },
    },
    context: createNavigationMenuContext,
    setup: withNavigationMenuContext,
  }
)

export { createNavigationMenu }
export { createNavigationMenuController } from "@ui-sdk/core/navigation-menu"
export type {
  NavigationMenuApi,
  NavigationMenuChangeOptions,
  NavigationMenuContentProps,
  NavigationMenuContentState,
  NavigationMenuController,
  NavigationMenuIndicatorProps,
  NavigationMenuIndicatorState,
  NavigationMenuItemProps,
  NavigationMenuItemState,
  NavigationMenuLinkIconProps,
  NavigationMenuLinkIconState,
  NavigationMenuLinkProps,
  NavigationMenuLinkState,
  NavigationMenuListState,
  NavigationMenuMotion,
  NavigationMenuOptions,
  NavigationMenuOrientation,
  NavigationMenuPrimitive,
  NavigationMenuState,
  NavigationMenuTriggerProps,
  NavigationMenuTriggerState,
  NavigationMenuValueChangeReason,
  NavigationMenuViewportProps,
  NavigationMenuViewportState,
} from "@ui-sdk/core/navigation-menu"
