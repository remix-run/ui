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

const commands = [
  { value: "calendar", label: "Calendar", icon: Calendar },
  { value: "emoji", label: "Search Emoji", icon: Smile },
  {
    value: "calculator",
    label: "Calculator",
    icon: Calculator,
    disabled: true,
  },
  { value: "profile", label: "Profile", icon: User },
  { value: "billing", label: "Billing", icon: CreditCard },
  { value: "settings", label: "Settings", icon: Settings },
]
function Example(handle: Handle) {
  const command = createCommand(handle, { onChange: () => handle.update() })
  return () => (
    <div mix={command.mix.root()}>
      <div data-slot="row">
        <Icon icon={Search} />
        <input
          aria-label="Search commands"
          placeholder="Try “prf” or “emo”…"
          mix={command.mix.input()}
        />
      </div>
      <div mix={command.mix.empty()}>No results found.</div>
      <div mix={command.mix.list()}>
        {commands.map((item) => (
          <div
            key={item.value}
            mix={command.mix.item({
              value: item.value,
              disabled: item.disabled,
            })}
          >
            <span mix={command.mix.itemIcon({ item: item.value })}>
              <Icon icon={item.icon} />
            </span>
            <span
              mix={command.mix.itemText({
                text: item.value,
                id: String(item.value),
              })}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export { Example }
