import { drawer as drawerPrimitive } from "@ui-sdk/core/drawer"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * A sheet you can open, drag, and resize from an edge of the screen.
 * @experimental
 */
const createDrawer = /* @__PURE__ */ createPrimitiveFactory(drawerPrimitive)

export { createDrawer }
export { createDrawerController, sheetPhysics } from "@ui-sdk/core/drawer"
export type {
  DrawerApi,
  DrawerBackdropState,
  DrawerContentProps,
  DrawerContentState,
  DrawerController,
  DrawerDismissAttemptDetails,
  DrawerDismissReason,
  DrawerDriver,
  DrawerHandleState,
  DrawerKeyframes,
  DrawerOpenChangeReason,
  DrawerOptions,
  DrawerOutletProps,
  DrawerOutletState,
  DrawerPayloadChangeReason,
  DrawerPrimitive,
  DrawerSide,
  DrawerSnapPointChangeReason,
  DrawerTriggerProps,
  SheetPhysics,
  SnapPoint,
} from "@ui-sdk/core/drawer"
