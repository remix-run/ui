import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"
import { useLog } from "../../../shared/remix/log"

const commands = [
  {
    value: "status",
    label: "status",
    arguments: [
      {
        name: "status",
        hint: "<status>",
        required: true,
        items: ["available", "busy", "away"],
      },
      {
        name: "until",
        hint: "[until]",
        items: ["30m", "1h", "4h", "today"],
        allowCustomValue: false,
      },
    ],
  },
  {
    value: "search",
    label: "search",
    arguments: [{ name: "query", hint: "<query>", required: true }],
  },
  { value: "away", label: "away", after: "submit" as const },
  { value: "clear", label: "clear" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle, { name: "message" })
  const menu = createTriggerMenu(handle, {
    triggers: [
      { char: "/", boundary: "start", type: "command", items: commands },
    ],
    onSelect: (value, details) =>
      log(
        ["Chose", `/${value}`, ...Object.values(details.arguments)].join(" ")
      ),
    onChange: () => handle.update(),
  })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(`Sent ${new FormData(event.currentTarget).get("message")}`)
      })}
    >
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Message</label>
        <textarea
          name="message"
          placeholder="Type / for commands…"
          mix={[field.mix.control(), menu.mix.input()]}
        />
      </div>
      {menu.hint.present && <span mix={menu.mix.hint()}>{menu.hint.hint}</span>}
      {menu.content().present && (
        <div mix={menu.mix.content()}>
          <div mix={menu.mix.list()}>
            {(menu.content.items as (string | TriggerMenuDataItem)[]).map(
              (entry) => {
                const item =
                  typeof entry === "string"
                    ? { value: entry, label: entry }
                    : entry
                return (
                  <div
                    key={item.value}
                    mix={menu.mix.item({
                      value: item.value,
                      label: item.label,
                      disabled: item.disabled,
                    })}
                  >
                    {item.label}
                  </div>
                )
              }
            )}
          </div>
        </div>
      )}
    </form>
  )
}

export { Example }
