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
  const command = createCommand(handle)
  return () => (
    <div mix={command}>
      <div data-slot="row">
        <Icon icon={Search} />
        <input
          aria-label="Search commands"
          placeholder="Try “prf” or “emo”…"
          mix={command.input()}
        />
      </div>
      <div mix={command.empty()}>No results found.</div>
      <div mix={command.list()}>
        {commands.map((item) => {
          const option = command.item({
            value: item.value,
            disabled: item.disabled,
          })
          return (
            <div key={item.value} mix={option}>
              <span mix={option.icon()}>
                <Icon icon={item.icon} />
              </span>
              <span mix={option.text({ text: item.value })}>{item.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { Example }
