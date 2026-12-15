import { type Handle, on } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect, createSelectController } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"
const statuses = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const status = createSelectController<string>()
  const select = createSelect(handle, {
    items: statuses,
    controller: status,
    placeholder: "Select a status",
  })

  return () => {
    const value = select.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", async () => {
              const { reason } = await status.open()
              log(`Closed by ${reason}, with ${status.getValue() ?? "nothing"}`)
            })}
          >
            Open and Wait
          </button>
          <button
            type="button"
            mix={on("click", () => {
              status.setValue("done")
            })}
          >
            Mark Done
          </button>
          <button
            type="button"
            mix={on("click", () => {
              status.clear()
            })}
          >
            Clear
          </button>
          <button type="button" mix={on("click", () => status.focus())}>
            Focus
          </button>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Status</label>
            <button mix={select.trigger()}>
              <span mix={value}>
                {value.state.label || select.state.placeholder}
              </span>
              <Icon icon={ChevronDown} />
            </button>
            <div mix={select.content()}>
              {statuses.map((item) => {
                const option = select.item({
                  value: item.value,
                  label: item.label,
                })
                return (
                  <div key={item.value} mix={option}>
                    {item.label}
                    <span mix={option.indicator()}>
                      <Icon icon={Check} />
                    </span>
                  </div>
                )
              })}
            </div>
          </field.Context>
        </div>
      </div>
    )
  }
}

export { Example }
