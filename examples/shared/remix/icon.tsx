import { createElement, type Handle } from "@remix-run/component"
import type { IconNode } from "lucide"

function Icon(
  handle: Handle<{
    icon: IconNode
    "data-checked"?: string
    "data-show"?: string
    "data-slot"?: string
    "data-variant"?: string
    fill?: string
  }>
) {
  return () => {
    const { icon, ...attributes } = handle.props
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        {...attributes}
      >
        {icon.map(([tag, attrs], index) =>
          createElement(tag, { ...attrs, key: index })
        )}
      </svg>
    )
  }
}

export { Icon }
