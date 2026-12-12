import {
  Calculator,
  Calendar,
  CreditCard,
  Search,
  Settings,
  Smile,
  User,
} from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createPopover } from "@ui-sdk/remix/popover"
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
  let open = false
  function setOpen(next: typeof open) {
    open = next
    update()
  }
  const log = useLog(handle)
  const popoverOptions = () =>
    ({ open, onOpenChange: setOpen }) satisfies NonNullable<
      Parameters<typeof createPopover>[1]
    >
  const popover = createPopover(handle, {
    ...popoverOptions(),
    onChange: () => handle.update(),
  })
  const command = createCommand(handle, {
    onAction: (value) => {
      log(`Ran ${value}`)
      setOpen(false)
    },
    onChange: () => handle.update(),
  })
  function update() {
    popover.instance.setOptions({
      ...popoverOptions(),
      id: popover.instance.id,
    })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <button mix={popover.mix.trigger()}>Actions</button>
      {popover.content().present ? (
        <div mix={popover.mix.content()}>
          <div mix={command.mix.root()}>
            <div data-slot="row">
              <Icon icon={Search} />
              <input
                aria-label="Search actions"
                placeholder="Search actions…"
                mix={command.mix.input()}
              />
            </div>
            <div mix={command.mix.empty()}>No results found.</div>
            <div mix={command.mix.list()}>
              <div mix={command.mix.group({ id: "group-1" })}>
                <div
                  mix={command.mix.groupLabel({
                    id: "group-1",
                    group: "group-1",
                  })}
                >
                  Suggestions
                </div>
                {commands.map((item) => (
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
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
