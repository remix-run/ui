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
import { type Handle } from "@remix-run/component"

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
  const command = createCommand(handle, { onChange: () => handle.update() })
  return () => (
    <div mix={command.mix.root()}>
      <div data-slot="row">
        <Icon icon={Search} />
        <input
          aria-label="Search commands"
          placeholder="Type a command or search…"
          mix={command.mix.input()}
        />
      </div>
      <div mix={command.mix.empty()}>No results found.</div>
      <div mix={command.mix.list()}>
        <div mix={command.mix.group({ id: "group-1" })}>
          <div
            mix={command.mix.groupLabel({ id: "group-1", group: "group-1" })}
          >
            Suggestions
          </div>
          {suggestions.map((item) => (
            <div
              key={item.value}
              mix={command.mix.item({
                group: "group-1",
                value: item.value,
                disabled: item.disabled,
              })}
            >
              <span mix={command.mix.itemIcon({ item: item.value })}>
                <Icon icon={item.icon} />
              </span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <div mix={command.mix.separator()} />
        <div mix={command.mix.group({ id: "group-2" })}>
          <div
            mix={command.mix.groupLabel({ id: "group-2", group: "group-2" })}
          >
            Settings
          </div>
          {settings.map((item) => (
            <div
              key={item.value}
              mix={command.mix.item({
                group: "group-2",
                value: item.value,
                shortcut: item.shortcut,
              })}
            >
              <span mix={command.mix.itemIcon({ item: item.value })}>
                <Icon icon={item.icon} />
              </span>
              <span>{item.label}</span>
              <kbd mix={command.mix.shortcut()} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Example }
