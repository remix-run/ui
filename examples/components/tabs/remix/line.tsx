import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "overview",
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Dashboard" mix={tabs.list()}>
        <button mix={tabs.tab("overview")}>Overview</button>
        <button mix={tabs.tab("analytics")}>Analytics</button>
        <button mix={tabs.tab("reports")}>Reports</button>
        <span mix={tabs.indicator()} />
      </div>
      <div mix={tabs.panel("overview")}>
        Revenue, visitors and sign-ups for the last 30 days.
      </div>
      <div mix={tabs.panel("analytics")}>
        Where visitors come from and what they do.
      </div>
      <div mix={tabs.panel("reports")}>Monthly reports, ready to download.</div>
    </div>
  )
}

export { Example }
