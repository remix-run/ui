import type { Handle } from "@remix-run/component"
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
  const details = createCollapsible(handle, {
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={details.mix.root()}>
      <button mix={details.mix.trigger()}>
        What Changed
        <Icon icon={ChevronDown} />
      </button>
      {details.panel.present && (
        <div mix={details.mix.panel()}>
          <ul>
            {handle.props.changes.map((change) => (
              <li key={change}>{change}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function Example(handle: Handle) {
  const timeline = createTimeline(handle)

  return () => (
    <div aria-label="Changelog" mix={timeline.mix.root()}>
      {releases.map(({ title, dateTime, time, description, changes }) => {
        const part = { value: title }
        return (
          <div key={part.value} mix={timeline.mix.item(part)}>
            <span mix={timeline.mix.marker(part)}></span>
            <span mix={timeline.mix.connector(part)} />
            <div mix={timeline.mix.title(part)}>{title}</div>
            <time datetime={dateTime} mix={timeline.mix.time(part)}>
              {time}
            </time>
            <p mix={timeline.mix.description(part)}>{description}</p>
            <Changes changes={changes} />
          </div>
        )
      })}
    </div>
  )
}

export { Example }
