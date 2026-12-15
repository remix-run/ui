import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"
import { Icon } from "../../../shared/remix/icon"
import { Clock, Reply, Search, Share, Trash } from "lucide"

const commands = [
  { value: "reply", icon: Reply, mirror: true },
  { value: "remind", icon: Clock },
  { value: "search", icon: Search },
  { value: "share", icon: Share },
  { value: "clear", icon: Trash },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const menu = createTriggerMenu(handle, {
    triggers: [{ char: "/", boundary: "start", type: "command" }],
  })
  return () => (
    <>
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Message</label>
          <textarea placeholder="Type / for commands…" mix={menu.input()} />
        </field.Context>
      </div>
      <div mix={menu.content()}>
        <div mix={menu.list()}>
          {commands.map((command) => {
            const option = menu.item({ value: command.value })
            return (
              <div key={command.value} mix={option}>
                <span mix={option.icon({ mirror: command.mirror })}>
                  <Icon icon={command.icon} />
                </span>
                {command.value}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export { Example }
