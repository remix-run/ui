import type { Handle } from "remix/component"
import { createTimeline } from "@ui-sdk/remix/timeline"

const milestones = [
  { title: "Kickoff", dateTime: "2026-01", time: "January" },
  { title: "Design review", dateTime: "2026-03", time: "March" },
  { title: "Beta", dateTime: "2026-06", time: "June" },
  { title: "Launch", dateTime: "2026-09", time: "September" },
]

function Example(handle: Handle) {
  const timeline = createTimeline(handle, {
    orientation: "horizontal",
    loop: false,
  })

  return () => (
    <div aria-label="Roadmap" mix={timeline}>
      {milestones.map(({ title, dateTime, time }) => {
        const item = timeline.item({ value: title })
        return (
          <div key={title} mix={item}>
            <span mix={item.marker()}></span>
            <span mix={item.connector()} />
            <div mix={item.title()}>{title}</div>
            <time datetime={dateTime} mix={item.time()}>
              {time}
            </time>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
