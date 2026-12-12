import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "account",
    onPresent: () => handle.update(),
  })
  return () => (
    <div mix={tabs.mix.root()}>
      <div aria-label="Settings" mix={tabs.mix.list()}>
        <button mix={tabs.mix.tab("account")}>Account</button>
        <button mix={tabs.mix.tab("password")}>Password</button>
      </div>
      {tabs.panel("account").present && (
        <div mix={tabs.mix.panel("account")}>
          Update your name, email address and profile photo. Your team sees
          changes right away.
        </div>
      )}
      {tabs.panel("password").present && (
        <div mix={tabs.mix.panel("password")}>
          Choose a new password for hollis@example.com. You stay signed in on
          this device.
        </div>
      )}
    </div>
  )
}

export { Example }
