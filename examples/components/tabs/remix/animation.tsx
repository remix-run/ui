import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "overview",
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Project" mix={tabs.list()}>
        <button mix={tabs.tab("overview")}>Overview</button>
        <button mix={tabs.tab("activity")}>Activity</button>
        <button mix={tabs.tab("settings")}>Settings</button>
        <span mix={tabs.indicator()} />
      </div>
      <div data-slot="stack">
        <div mix={tabs.panel("overview")}>
          The launch is on track for Friday, with 4 of 6 tasks done.
        </div>
        <div mix={tabs.panel("activity")}>
          Inès Moreau deployed to production and Kofi Mensah left a review.
        </div>
        <div mix={tabs.panel("settings")}>
          Rename the project, transfer it to another team or archive it.
        </div>
      </div>
    </div>
  )
}

export { Example }
