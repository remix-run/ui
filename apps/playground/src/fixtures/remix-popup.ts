import { createElement, Portal, type RemixNode } from "@remix-run/component"
import { portalTarget } from "@ui-sdk/core/renderer"

function placePopup(
  container: HTMLElement | null | undefined,
  popup: RemixNode
) {
  const target = portalTarget(container)
  return target && target instanceof HTMLElement
    ? createElement(Portal, { container: target }, popup)
    : popup
}

export { placePopup }
