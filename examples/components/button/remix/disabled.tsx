import type { Handle } from "remix/component"
import { createButton } from "@ui-sdk/remix/button"

function Example(handle: Handle) {
  const button = createButton(handle, { disabled: true })
  return () => <button mix={button}>Disabled</button>
}

export { Example }
