import type { Handle } from "@remix-run/component"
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
    <div aria-label="Roadmap" mix={timeline.mix.root()}>
      {milestones.map(({ title, dateTime, time }) => {
        const part = { value: title }
        return (
          <div key={part.value} mix={timeline.mix.item(part)}>
            <span mix={timeline.mix.marker(part)}></span>
            <span mix={timeline.mix.connector(part)} />
            <div mix={timeline.mix.title(part)}>{title}</div>
            <time datetime={dateTime} mix={timeline.mix.time(part)}>
              {time}
            </time>
          </div>
        )
      })}
    </div>
  )
}

export { Example }
