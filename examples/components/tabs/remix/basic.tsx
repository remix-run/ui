import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "account",
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Settings" mix={tabs.list()}>
        <button mix={tabs.tab("account")}>Account</button>
        <button mix={tabs.tab("password")}>Password</button>
      </div>
      <div mix={tabs.panel("account")}>
        Update your name, email address and profile photo. Your team sees
        changes right away.
      </div>
      <div mix={tabs.panel("password")}>
        Choose a new password for hollis@example.com. You stay signed in on this
        device.
      </div>
    </div>
  )
}

export { Example }
