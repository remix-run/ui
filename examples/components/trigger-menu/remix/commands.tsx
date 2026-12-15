import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"
import { getLog } from "../../../shared/remix/log"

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
  const log = getLog(handle)
  const field = createField(handle, { name: "message" })
  const menu = createTriggerMenu(handle, {
    triggers: [
      { char: "/", boundary: "start", type: "command", items: commands },
    ],
    onSelect: (value, details) =>
      log(
        ["Chose", `/${value}`, ...Object.values(details.arguments)].join(" ")
      ),
  })
  return () => {
    const hint = menu.hint()
    const content = menu.content()
    return (
      <form
        data-slot="stack"
        mix={on("submit", (event) => {
          event.preventDefault()
          log(`Sent ${new FormData(event.currentTarget).get("message")}`)
        })}
      >
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Message</label>
            <textarea
              name="message"
              placeholder="Type / for commands…"
              mix={menu.input()}
            />
          </field.Context>
        </div>
        <span mix={hint}>{hint.state.hint}</span>
        <div mix={content}>
          <div mix={menu.list()}>
            {content.state.items.map((entry) => {
              const item =
                typeof entry === "string"
                  ? { value: entry, label: entry }
                  : entry
              return (
                <div
                  key={item.value}
                  mix={menu.item({
                    value: item.value,
                    label: item.label,
                  })}
                >
                  {item.label}
                </div>
              )
            })}
          </div>
        </div>
      </form>
    )
  }
}

export { Example }
