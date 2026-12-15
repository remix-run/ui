import type { Handle } from "remix/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"

function Example(handle: Handle) {
  const tip = createTooltip(handle)
  return () => (
    <>
      <a
        data-variant="link"
        href="https://example.com/changelog"
        mix={tip.trigger()}
      >
        Changelog
      </a>
      <div mix={tip.content()}>See what's new in 2.0</div>
    </>
  )
}

export { Example }
