import { createRoot, type Handle } from "remix/component"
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
    onOpenChange: (open, { event }) => {
      if (open) {
        setChange(describeChange("popover", "open", event))
      }
    },
  })

  return () => {
    const popoverContent = popover.content()
    const tooltipContent = tooltip.content()
    const hoverCardContent = hoverCard.content()
    return (
      <div class="fixture">
        <button>Before</button>

        {fixture.days.map((day) => (
          <button
            key={day}
            mix={tooltip.trigger({ payload: day.toLowerCase() })}
          >
            {day}
          </button>
        ))}
        {tooltipContent.present ? (
          <div class="tooltip" mix={tooltipContent}>
            {`Tip for ${tooltipContent.state.payload}`}
          </div>
        ) : null}

        {fixture.people.map((person) => (
          <a
            key={person}
            href={`#${person}`}
            mix={hoverCard.trigger({ payload: person.toLowerCase() })}
          >
            {person}
          </a>
        ))}
        {hoverCardContent.present ? (
          <div class="hover-card" mix={hoverCardContent}>
            {`Card for ${hoverCardContent.state.payload}`}
          </div>
        ) : null}

        <button mix={popover.trigger()}>{fixture.popover.trigger}</button>
        {popoverContent.present ? (
          <div class="popup" mix={popoverContent}>
            {fixture.popover.content}
          </div>
        ) : null}

        <output role="status" aria-label="Last change">
          {change}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
