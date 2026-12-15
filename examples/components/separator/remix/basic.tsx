import type { Handle } from "remix/component"
import { createSeparator } from "@ui-sdk/remix/separator"

function Example(handle: Handle) {
  const separator = createSeparator(handle)
  return () => (
    <div data-slot="stack">
      <div data-slot="stack">
        <h3>Hollis Grant</h3>
        <p data-slot="hint">hollis@example.com</p>
      </div>
      <div mix={separator} />
      <p>
        Designs the billing and onboarding flows, and reviews every new pricing
        page.
      </p>
    </div>
  )
}

export { Example }
