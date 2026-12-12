import { createMixin } from "@remix-run/component"
import type { Part, PrimitiveInstance } from "@ui-sdk/core"
import { renderedAt } from "@ui-sdk/core/renderer"

const parentContent = createMixin<HTMLElement, [Part]>((handle) => {
  let content: Part | undefined
  handle.addEventListener("insert", ({ node }) => {
    renderedAt(node, () => content?.el)
  })
  handle.addEventListener("remove", () => {
    content = undefined
  })
  return (part) => {
    content = part
    return handle.element
  }
})

/**
 * Connect a nested portal to its parent popup. For keyed content, pass the same props as the parent's content mixin.
 * @experimental
 */
function popupParent(
  parent: { instance: PrimitiveInstance },
  props?: { id?: string; value?: string }
) {
  return parentContent(parent.instance.part("content", props, true))
}

export { popupParent }
export { OverlayHost, type OverlayHostProps } from "./overlay-host"
export { createOverlays, overlays } from "@ui-sdk/core/overlays"
export type { OverlayEntry, Overlays } from "@ui-sdk/core/overlays"
