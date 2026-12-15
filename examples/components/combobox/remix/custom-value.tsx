import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const titles = [
  "Designer",
  "Engineer",
  "Engineering manager",
  "Product manager",
  "Researcher",
]
function Example(handle: Handle) {
  const log = getLog(handle)
  let value: string | null = null

  const combobox = createCombobox<string>(handle, {
    allowCustomValue: true,
    value,
    onValueChange: (next, details) => {
      value = next
      handle.update()
      log(`${next ? `“${next}”` : "No title"} (${details.reason})`)
    },
  })
  return () => {
    combobox.setOptions({ value })
    const empty = combobox.empty()
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Job title</label>
          <input placeholder="Type any title…" mix={combobox.input()} />
        </div>
        <div mix={combobox.content()}>
          <div mix={empty}>
            {empty.state.empty
              ? `Press Enter to use “${empty.state.query}”.`
              : null}
          </div>
          <div mix={combobox.list()}>
            {titles.map((title) => {
              const option = combobox.item({ value: title })
              return (
                <div key={title} mix={option}>
                  {title}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </>
    )
  }
}

export { Example }
