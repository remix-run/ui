import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Message</label>
        <textarea
          placeholder="Type / for commands…"
          mix={[field.mix.control(), menu.mix.input()]}
        />
      </div>
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.list()}>
            {commands.map((command) => (
              <div
                key={command.value}
                mix={menu.mix.item({ value: command.value })}
              >
                <span mix={menu.mix.itemIcon({ mirror: command.mirror })}>
                  <Icon icon={command.icon} />
                </span>
                {command.value}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
