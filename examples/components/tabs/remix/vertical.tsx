import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "general",
    orientation: "vertical",
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={tabs.mix.root()}>
      <div aria-label="Preferences" mix={tabs.mix.list()}>
        <button mix={tabs.mix.tab("general")}>General</button>
        <button mix={tabs.mix.tab("security")}>Security</button>
        <button mix={tabs.mix.tab("integrations")}>Integrations</button>
      </div>
      {tabs.panel("general").present && (
        <div mix={tabs.mix.panel("general")}>
          Choose your language, time zone and the page you start on.
        </div>
      )}
      {tabs.panel("security").present && (
        <div mix={tabs.mix.panel("security")}>
          Manage passkeys, signed-in sessions and recovery codes.
        </div>
      )}
      {tabs.panel("integrations").present && (
        <div mix={tabs.mix.panel("integrations")}>
          Connect your calendar and chat apps to get reminders.
        </div>
      )}
    </div>
  )
}

export { Example }
