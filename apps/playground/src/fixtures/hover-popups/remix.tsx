import { createRoot, type Handle } from "@remix-run/component"
import { createHoverCard } from "@ui-sdk/remix/hover-card"
import { createPopover } from "@ui-sdk/remix/popover"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import {
  describeChange,
  hoverPopupsFixture as fixture,
} from "tests/fixtures/hover-popups.ts"

function Fixture(handle: Handle) {
  let change = ""
  const setChange = (next: string) => {
    change = next
    handle.update()
  }

  const tooltip = createTooltip(handle, {
    delay: 0,
    onChange: () => handle.update(),
    onOpenChange: (open, { event }) => {
      if (open) {
        setChange(describeChange("tooltip", "open", event))
      }
    },
    onPayloadChange: (payload, { event }) => {
      setChange(describeChange("tooltip", `payload ${payload}`, event))
    },
  })

  const hoverCard = createHoverCard(handle, {
    delay: 0,
    closeDelay: 0,
    onChange: () => handle.update(),
    onOpenChange: (open, { event }) => {
      if (open) {
        setChange(describeChange("hover card", "open", event))
      }
    },
    onPayloadChange: (payload, { event }) => {
      setChange(describeChange("hover card", `payload ${payload}`, event))
    },
  })

  const popover = createPopover(handle, {
    openOnHover: true,
    delay: 0,
    closeDelay: 0,
    onPresent: () => handle.update(),
    onOpenChange: (open, { event }) => {
      if (open) {
        setChange(describeChange("popover", "open", event))
      }
    },
  })

  return () => (
    <div class="fixture">
      <button>Before</button>

      {fixture.days.map((day) => (
        <button
          key={day}
          mix={tooltip.mix.trigger({ payload: day.toLowerCase() })}
        >
          {day}
        </button>
      ))}
      {tooltip.open ? (
        <div class="tooltip" mix={tooltip.mix.content()}>
          {`Tip for ${tooltip.content.payload}`}
        </div>
      ) : null}

      {fixture.people.map((person) => (
        <a
          key={person}
          href={`#${person}`}
          mix={hoverCard.mix.trigger({ payload: person.toLowerCase() })}
        >
          {person}
        </a>
      ))}
      {hoverCard.open ? (
        <div class="hover-card" mix={hoverCard.mix.content()}>
          {`Card for ${hoverCard.content.payload}`}
        </div>
      ) : null}

      <button mix={popover.mix.trigger()}>{fixture.popover.trigger}</button>
      {popover.open ? (
        <div class="popup" mix={popover.mix.content()}>
          {fixture.popover.content}
        </div>
      ) : null}

      <output role="status" aria-label="Last change">
        {change}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
