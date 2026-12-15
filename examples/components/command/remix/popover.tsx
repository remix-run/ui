import {
  Calculator,
  Calendar,
  CreditCard,
  Search,
  Settings,
  Smile,
  User,
} from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createPopover } from "@ui-sdk/remix/popover"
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
  let open = false
  function setOpen(next: typeof open) {
    open = next
    handle.update()
  }
  const log = getLog(handle)

  const popover = createPopover(handle, { open, onOpenChange: setOpen })
  const command = createCommand(handle, {
    onAction: (value) => {
      log(`Ran ${value}`)
      setOpen(false)
    },
  })
  return () => {
    popover.setOptions({ open })
    const group = command.group({ id: "group-1" })
    return (
      <div data-slot="stack">
        <button mix={popover.trigger()}>Actions</button>
        <div mix={popover.content()}>
          <div mix={command}>
            <div data-slot="row">
              <Icon icon={Search} />
              <input
                aria-label="Search actions"
                placeholder="Search actions…"
                mix={command.input()}
              />
            </div>
            <div mix={command.empty()}>No results found.</div>
            <div mix={command.list()}>
              <div mix={group}>
                <div mix={group.label()}>Suggestions</div>
                {commands.map((item) => {
                  const option = group.item({
                    value: item.value,
                    disabled: item.disabled,
                  })
                  return (
                    <div key={item.value} mix={option}>
                      <span mix={option.icon()}>
                        <Icon icon={item.icon} />
                      </span>
                      {item.label}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
