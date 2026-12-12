import { on, type Handle } from "@remix-run/component"
import {
  createTimeline,
  createTimelineController,
  type TimelineStatus,
} from "@ui-sdk/remix/timeline"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const steps: {
  value: string
  title: string
  dateTime: string
  time: string
  description: string
  status: TimelineStatus
}[] = [
  {
    value: "placed",
    title: "Order placed",
    dateTime: "2026-11-01",
    time: "Nov 1",
    description: "We received your order.",
    status: "complete",
  },
  {
    value: "packed",
    title: "Packed",
    dateTime: "2026-11-02",
    time: "Nov 2",
    description: "Your items left the shelf.",
    status: "complete",
  },
  {
    value: "shipped",
    title: "Shipped",
    dateTime: "2026-11-03",
    time: "Nov 3",
    description: "On its way with the carrier.",
    status: "current",
  },
  {
    value: "delivered",
    title: "Delivered",
    dateTime: "2026-11-05",
    time: "Nov 5",
    description: "Expected by Thursday.",
    status: "upcoming",
  },
]

function Example(handle: Handle) {
  const controller = createTimelineController()
  const timeline = createTimeline(handle, { controller })

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          mix={on("click", () => {
            controller.focus("shipped")
          })}
        >
          Go to Current Step
        </button>
      </div>
      <div aria-label="Order status" mix={timeline.mix.root()}>
        {steps.map(({ value, title, dateTime, time, description, status }) => {
          const part = { value, status }
          return (
            <div key={part.value} mix={timeline.mix.item(part)}>
              <span mix={timeline.mix.marker(part)}>
                {status === "complete" && <Icon icon={Check} />}
              </span>
              <span mix={timeline.mix.connector(part)} />
              <div mix={timeline.mix.title(part)}>{title}</div>
              <time datetime={dateTime} mix={timeline.mix.time(part)}>
                {time}
              </time>
              <p mix={timeline.mix.description(part)}>{description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { Example }
