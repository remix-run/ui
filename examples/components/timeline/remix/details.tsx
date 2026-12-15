import type { Handle } from "remix/component"
import { createTimeline } from "@ui-sdk/remix/timeline"
import { createCollapsible } from "@ui-sdk/remix/collapsible"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const releases = [
  {
    title: "Version 2.4",
    dateTime: "2026-10-28",
    time: "October 28",
    description: "Faster search and resumable uploads.",
    changes: [
      "Search now matches file contents, not only names.",
      "Uploads resume after the connection drops.",
    ],
  },
  {
    title: "Version 2.3",
    dateTime: "2026-09-30",
    time: "September 30",
    description: "Shared links and a new sidebar.",
    changes: [
      "Shared links remember the folder they were opened from.",
      "The sidebar collapses to icons on narrow screens.",
    ],
  },
  {
    title: "Version 2.2",
    dateTime: "2026-08-26",
    time: "August 26",
    description: "Dark mode follows your system.",
    changes: ["Dark mode follows the system setting.", "Avatars are sharper."],
  },
]

function Changes(handle: Handle<{ changes: string[] }>) {
  const details = createCollapsible(handle)
  return () => (
    <div mix={details}>
      <button mix={details.trigger()}>
        What Changed
        <Icon icon={ChevronDown} />
      </button>
      <div mix={details.panel()}>
        <ul>
          {handle.props.changes.map((change) => (
            <li key={change}>{change}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Example(handle: Handle) {
  const timeline = createTimeline(handle)

  return () => (
    <div aria-label="Changelog" mix={timeline}>
      {releases.map(({ title, dateTime, time, description, changes }) => {
        const item = timeline.item({ value: title })
        return (
          <div key={title} mix={item}>
            <span mix={item.marker()}></span>
            <span mix={item.connector()} />
            <div mix={item.title()}>{title}</div>
            <time datetime={dateTime} mix={item.time()}>
              {time}
            </time>
            <p mix={item.description()}>{description}</p>
            <Changes changes={changes} />
          </div>
        )
      })}
    </div>
  )
}

export { Example }
