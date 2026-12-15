import { Icon } from "../../../shared/remix/icon"

import { CreditCard, Settings, User } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "remix/component"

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
  const log = getLog(handle)
  const command = createCommand(handle, {
    onAction: (value) => log(`Ran ${value}`),
  })
  return () => {
    const group = command.group({ id: "group-1" })
    return (
      <div data-slot="stack">
        <div mix={command}>
          <input
            aria-label="Search settings"
            placeholder="Search settings…"
            mix={command.input()}
          />
          <div mix={command.list()}>
            <div mix={group}>
              <div mix={group.label()}>Settings</div>
              {settings.map((item) => {
                const option = group.item({
                  value: item.value,
                  shortcut: item.shortcut,
                })
                const shortcut = option.shortcut()
                return (
                  <div key={item.value} mix={option}>
                    <span mix={option.icon()}>
                      <Icon icon={item.icon} />
                    </span>
                    <span>{item.label}</span>
                    <kbd mix={shortcut}>{shortcut.state.text}</kbd>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
