import type { Handle } from "remix/component"
import { createButton } from "@ui-sdk/remix/button"

function Example(handle: Handle) {
  const start = createButton(handle)
  const changelog = createButton(handle, { disabled: true })
  return () => (
    <div data-slot="row">
      <a href="#installation" mix={start}>
        Get Started
      </a>
      <a href="#changelog" mix={changelog}>
        Changelog
      </a>
    </div>
  )
}

export { Example }
