import type { Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"

function Example(handle: Handle) {
  const tip = createTooltip(handle, { onPresent: () => handle.update() })
  return () => (
    <>
      <a
        data-variant="link"
        href="https://example.com/changelog"
        mix={tip.mix.trigger()}
      >
        Changelog
      </a>
      {tip.content.present && (
        <div mix={tip.mix.content()}>See what's new in 2.0</div>
      )}
    </>
  )
}

export { Example }
