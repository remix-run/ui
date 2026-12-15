import type { Handle } from "remix/component"
import { createSeparator } from "@ui-sdk/remix/separator"

function Example(handle: Handle) {
  const first = createSeparator(handle)
  const second = createSeparator(handle)
  return () => (
    <div data-slot="stack">
      <dl>
        <dt>Plan</dt>
        <dd>Pro</dd>
      </dl>
      <div mix={first} />
      <dl>
        <dt>Seats</dt>
        <dd>8 of 10</dd>
      </dl>
      <div mix={second} />
      <dl>
        <dt>Renews</dt>
        <dd>December 1, 2026</dd>
      </dl>
    </div>
  )
}

export { Example }
