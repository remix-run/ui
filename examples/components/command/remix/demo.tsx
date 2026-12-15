import {
  Calculator,
  Calendar,
  CreditCard,
  Search,
  Settings,
  Smile,
  User,
} from "lucide"
import { createCommand } from "@ui-sdk/remix/command"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const suggestions = [
  { value: "calendar", label: "Calendar", icon: Calendar },
  { value: "emoji", label: "Search Emoji", icon: Smile },
  {
    value: "calculator",
    label: "Calculator",
    icon: Calculator,
    disabled: true,
  },
]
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
  const command = createCommand(handle)
  return () => {
    const group = command.group({ id: "group-1" })
    const commandListGroup = command.group({ id: "group-2" })
    return (
      <div mix={command}>
        <div data-slot="row">
          <Icon icon={Search} />
          <input
            aria-label="Search commands"
            placeholder="Type a command or search…"
            mix={command.input()}
          />
        </div>
        <div mix={command.empty()}>No results found.</div>
        <div mix={command.list()}>
          <div mix={group}>
            <div mix={group.label()}>Suggestions</div>
            {suggestions.map((item) => {
              const option = group.item({
                value: item.value,
                disabled: item.disabled,
              })
              return (
                <div key={item.value} mix={option}>
                  <span mix={option.icon()}>
                    <Icon icon={item.icon} />
                  </span>
                  <span>{item.label}</span>
                </div>
              )
            })}
          </div>
          <div mix={command.separator()} />
          <div mix={commandListGroup}>
            <div mix={commandListGroup.label()}>Settings</div>
            {settings.map((item) => {
              const option = commandListGroup.item({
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
    )
  }
}

export { Example }
