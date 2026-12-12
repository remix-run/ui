import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const hoverCard = createHoverCard(handle, { onChange: () => handle.update() })
  return () => (
    <>
      <a href="https://example.com/people/hollis" mix={hoverCard.mix.trigger()}>
        @hollis
      </a>
      {hoverCard.content().present ? (
        <div mix={hoverCard.mix.content()}>
          <div data-slot="row">
            <span data-slot="initials" aria-hidden="true">
              HG
            </span>
            <div data-slot="stack">
              <p>Hollis Grant</p>
              <p>
                Design engineer on the payments team. Writes about forms and
                motion.
              </p>
              <p data-slot="hint">Joined March 2021</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

export { Example }
