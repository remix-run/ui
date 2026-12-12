import type { Handle } from "@remix-run/component"
import { createTimeline } from "@ui-sdk/remix/timeline"

const events = [
  {
    title: "Deployed to production",
    dateTime: "2026-11-10T14:32",
    time: "Today, 2:32 PM",
    description: "Version 2.4.1 is live in every region.",
  },
  {
    title: "Checks passed",
    dateTime: "2026-11-10T14:20",
    time: "Today, 2:20 PM",
    description: "312 tests and the bundle size budget.",
  },
  {
    title: "Pull request merged",
    dateTime: "2026-11-10T13:58",
    time: "Today, 1:58 PM",
    description: "Ada merged Cache search results into main.",
  },
  {
    title: "Review requested",
    dateTime: "2026-11-09T17:05",
    time: "Yesterday, 5:05 PM",
    description: "Grace and Linus were asked to review.",
  },
]

function Example(handle: Handle) {
  const timeline = createTimeline(handle)
  return () => (
    <div aria-label="Activity" mix={timeline.mix.root()}>
      {events.map((event) => {
        const part = { value: event.title }
        return (
          <div key={event.title} mix={timeline.mix.item(part)}>
            <span mix={timeline.mix.marker(part)} />
            <span mix={timeline.mix.connector(part)} />
            <div mix={timeline.mix.title(part)}>{event.title}</div>
            <time datetime={event.dateTime} mix={timeline.mix.time(part)}>
              {event.time}
            </time>
            <div mix={timeline.mix.description(part)}>{event.description}</div>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
