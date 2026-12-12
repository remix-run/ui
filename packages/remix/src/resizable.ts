import { resizable as resizablePrimitive } from "@ui-sdk/core/resizable"
import { createPrimitiveFactory } from "./use-primitive"

/**
 * Resize, collapse, and save panel layouts with pointer and keyboard controls.
 * @experimental
 */
const createResizable =
  /* @__PURE__ */ createPrimitiveFactory(resizablePrimitive)

export { createResizable }
export {
  createResizableController,
  resizableStorageKey,
} from "@ui-sdk/core/resizable"
export type {
  ResizableApi,
  ResizableChangeOptions,
  ResizableController,
  ResizableHandleProps,
  ResizableHandleState,
  ResizableLayoutChangeDetails,
  ResizableLayoutChangeReason,
  ResizableLayoutCommitDetails,
  ResizableOptions,
  ResizablePanelProps,
  ResizablePanelState,
  ResizablePrimitive,
  ResizableSize,
  ResizableState,
  ResizableStorage,
} from "@ui-sdk/core/resizable"
