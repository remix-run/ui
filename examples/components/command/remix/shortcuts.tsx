import { Icon } from "../../../shared/remix/icon"

import { CreditCard, Settings, User } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "@remix-run/component"

const settings = [
  { value: "profile", label: "Profile", icon: User, shortcut: "mod+p" },
  {
    value: "billing",
    label: "Billing",
    icon: CreditCard,
    shortcut: "mod+b",
  },
  {
    value: "settings",
    label: "Settings",
    icon: Settings,
    shortcut: "mod+s",
  },
]
function Example(handle: Handle) {
  const log = useLog(handle)
  const command = createCommand(handle, {
    onAction: (value) => log(`Ran ${value}`),
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div mix={command.mix.root()}>
        <input
          aria-label="Search settings"
          placeholder="Search settings…"
          mix={command.mix.input()}
        />
        <div mix={command.mix.list()}>
          <div mix={command.mix.group({ id: "group-1" })}>
            <div
              mix={command.mix.groupLabel({ id: "group-1", group: "group-1" })}
            >
              Settings
            </div>
            {settings.map((item) => (
              <div
                key={item.value}
                mix={command.mix.item({
                  group: "group-1",
                  value: item.value,
                  shortcut: item.shortcut,
                })}
              >
                <span mix={command.mix.itemIcon({ item: item.value })}>
                  <Icon icon={item.icon} />
                </span>
                <span>{item.label}</span>
                <kbd mix={command.mix.shortcut({ shortcut: item.shortcut })}>
                  {command.shortcut({ shortcut: item.shortcut }).text}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
