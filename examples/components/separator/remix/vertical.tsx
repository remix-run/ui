import type { Handle } from "remix/component"
import { createSeparator } from "@ui-sdk/remix/separator"

function Example(handle: Handle) {
  const first = createSeparator(handle, { orientation: "vertical" })
  const second = createSeparator(handle, { orientation: "vertical" })
  return () => (
    <nav aria-label="Legal" data-slot="row">
      <a href="#">Privacy</a>
      <div mix={first} />
      <a href="#">Terms</a>
      <div mix={second} />
      <a href="#">Cookies</a>
    </nav>
  )
}

export { Example }
