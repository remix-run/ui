import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "overview",
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={tabs.mix.root()}>
      <div aria-label="Dashboard" mix={tabs.mix.list()}>
        <button mix={tabs.mix.tab("overview")}>Overview</button>
        <button mix={tabs.mix.tab("analytics")}>Analytics</button>
        <button mix={tabs.mix.tab("reports")}>Reports</button>
        <span mix={tabs.mix.indicator()} />
      </div>
      {tabs.panel("overview").present && (
        <div mix={tabs.mix.panel("overview")}>
          Revenue, visitors and sign-ups for the last 30 days.
        </div>
      )}
      {tabs.panel("analytics").present && (
        <div mix={tabs.mix.panel("analytics")}>
          Where visitors come from and what they do.
        </div>
      )}
      {tabs.panel("reports").present && (
        <div mix={tabs.mix.panel("reports")}>
          Monthly reports, ready to download.
        </div>
      )}
    </div>
  )
}

export { Example }
