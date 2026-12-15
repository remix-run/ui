import { createRoot, on, type Handle } from "remix/component"
import {
  createTimeline,
  createTimelineController,
} from "@ui-sdk/remix/timeline"
import {
  advance,
  timelineFixture as f,
  timelineOptions,
  type TimelineFixtureEvent,
} from "tests/fixtures/timeline.ts"

const controller = createTimelineController()

function Fixture(handle: Handle) {
  let events: readonly TimelineFixtureEvent[] = f.events
  const tl = createTimeline(handle, {
    controller,
    ...timelineOptions(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div class="timeline" aria-label={f.label} mix={tl.root()}>
        {events.map((event) => {
          const itemProps = { value: event.value, status: event.status }
          return (
            <div key={event.value} mix={tl.item(itemProps)}>
              <div mix={tl.marker(itemProps)} />
              <div mix={tl.connector(itemProps)} />
              <div mix={tl.title(itemProps)}>{event.title}</div>
              <time datetime={event.dateTime} mix={tl.time(itemProps)}>
                {event.time}
              </time>
              <div mix={tl.description(itemProps)}>{event.description}</div>
              {event.link ? (
                <a href={event.link.href}>{event.link.label}</a>
              ) : null}
            </div>
          )
        })}
      </div>
      <button>After</button>
      <button
        mix={on("click", () => {
          events = [f.added, ...events]
          handle.update()
        })}
      >
        Add Event
      </button>
      <button
        mix={on("click", () => {
          events = [...events].reverse()
          handle.update()
        })}
      >
        Reverse
      </button>
      <button mix={on("click", () => controller.focus("shipped"))}>
        Focus Current
      </button>
      <button
        mix={on("click", () => {
          events = advance(events)
          handle.update()
        })}
      >
        Advance
      </button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
