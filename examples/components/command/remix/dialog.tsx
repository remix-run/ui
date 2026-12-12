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
import { createDialog } from "@ui-sdk/remix/dialog"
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
  const dialogOptions = () =>
    ({ open, onOpenChange: setOpen }) satisfies NonNullable<
      Parameters<typeof createDialog>[1]
    >
  const dialog = createDialog(handle, {
    ...dialogOptions(),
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
    dialog.instance.setOptions({ ...dialogOptions(), id: dialog.instance.id })
    handle.update()
  }
  return () => (
    <div data-slot="stack">
      <button mix={dialog.mix.trigger({ shortcut: "mod+k" })}>
        Search…
        <kbd mix={dialog.mix.shortcut()} />
      </button>
      {dialog.backdrop().present ? <div mix={dialog.mix.backdrop()} /> : null}
      {dialog.content().present ? (
        <div mix={dialog.mix.content()}>
          <h2 mix={dialog.mix.title()}>Command palette</h2>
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
