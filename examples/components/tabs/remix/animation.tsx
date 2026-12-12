import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "overview",
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={tabs.mix.root()}>
      <div aria-label="Project" mix={tabs.mix.list()}>
        <button mix={tabs.mix.tab("overview")}>Overview</button>
        <button mix={tabs.mix.tab("activity")}>Activity</button>
        <button mix={tabs.mix.tab("settings")}>Settings</button>
        <span mix={tabs.mix.indicator()} />
      </div>
      <div data-slot="stack">
        {tabs.panel("overview").present && (
          <div mix={tabs.mix.panel("overview")}>
            The launch is on track for Friday, with 4 of 6 tasks done.
          </div>
        )}
        {tabs.panel("activity").present && (
          <div mix={tabs.mix.panel("activity")}>
            Inès Moreau deployed to production and Kofi Mensah left a review.
          </div>
        )}
        {tabs.panel("settings").present && (
          <div mix={tabs.mix.panel("settings")}>
            Rename the project, transfer it to another team or archive it.
          </div>
        )}
      </div>
    </div>
  )
}

export { Example }
