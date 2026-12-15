import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const card = createHoverCard(handle)
  return () => (
    <>
      <a href="https://example.com/people/hollis" mix={card.trigger()}>
        @hollis
      </a>
      <div mix={card.content()}>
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
    </>
  )
}

export { Example }
