import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "general",
    orientation: "vertical",
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Preferences" mix={tabs.list()}>
        <button mix={tabs.tab("general")}>General</button>
        <button mix={tabs.tab("security")}>Security</button>
        <button mix={tabs.tab("integrations")}>Integrations</button>
      </div>
      <div mix={tabs.panel("general")}>
        Choose your language, time zone and the page you start on.
      </div>
      <div mix={tabs.panel("security")}>
        Manage passkeys, signed-in sessions and recovery codes.
      </div>
      <div mix={tabs.panel("integrations")}>
        Connect your calendar and chat apps to get reminders.
      </div>
    </div>
  )
}

export { Example }
