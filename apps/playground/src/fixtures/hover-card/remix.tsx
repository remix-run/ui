import { placePopup } from "../remix-popup"
import { createRoot, type Handle } from "@remix-run/component"
import { createHoverCard } from "@ui-sdk/remix/hover-card"
import {
  hoverCardContentOptions,
  hoverCardFixture,
  hoverCardOptions,
} from "tests/fixtures/hover-card.ts"

function Fixture(handle: Handle) {
  const options = hoverCardOptions()
  let action = ""
  const fixture = hoverCardFixture
  const card = createHoverCard(handle, {
    ...options,
    onOpenChange: (open, { reason }) => {
      action = `${open ? "open" : "close"}: ${reason}`
      handle.update()
    },
    onPresent: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <a href={fixture.href} mix={card.mix.trigger()}>
        {fixture.trigger}
      </a>
      {card.open
        ? placePopup(
            options.container,
            <div
              class="hover-card"
              mix={card.mix.content(hoverCardContentOptions())}
            >
              <div class="arrow" mix={card.mix.arrow()} />
              <p>
                <strong>{fixture.name}</strong>
              </p>
              <p>{fixture.bio}</p>
              <a href={fixture.linkHref}>{fixture.link}</a>
            </div>
          )
        : null}
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
