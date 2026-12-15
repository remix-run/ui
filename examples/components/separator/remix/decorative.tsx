import type { Handle } from "remix/component"
import { createSeparator } from "@ui-sdk/remix/separator"

function Example(handle: Handle) {
  const before = createSeparator(handle, { decorative: true })
  const after = createSeparator(handle, { decorative: true })
  return () => (
    <div data-slot="stack">
      <button type="button" data-variant="solid">
        Sign In with Passkey
      </button>
      <div data-slot="row">
        <div mix={before} />
        <span>or</span>
        <div mix={after} />
      </div>
      <button type="button">Email Me a Link</button>
    </div>
  )
}

export { Example }
