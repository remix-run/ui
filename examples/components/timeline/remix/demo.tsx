import type { Handle } from "remix/component"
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
    <div aria-label="Activity" mix={timeline}>
      {events.map((event) => {
        const item = timeline.item({ value: event.title })
        return (
          <div key={event.title} mix={item}>
            <span mix={item.marker()} />
            <span mix={item.connector()} />
            <div mix={item.title()}>{event.title}</div>
            <time datetime={event.dateTime} mix={item.time()}>
              {event.time}
            </time>
            <div mix={item.description()}>{event.description}</div>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
