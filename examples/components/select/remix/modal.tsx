import { type Handle, on } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const statuses = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
]

const modes = [
  { value: "pointer", label: "Pointer" },
  { value: true, label: "Modal" },
  { value: false, label: "Non-modal" },
] as const

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  let modal: boolean | "pointer" = "pointer"
  const select = createSelect(handle, {
    items: statuses,
    modal,
    defaultValue: "todo",
  })

  return () => {
    select.setOptions({ modal })
    const value = select.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          {modes.map((mode) => (
            <button
              type="button"
              key={mode.label}
              aria-pressed={mode.value === modal}
              mix={on("click", () => {
                modal = mode.value
                handle.update()
              })}
            >
              {mode.label}
            </button>
          ))}
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Status</label>
            <button mix={select.trigger()}>
              <span mix={value}>{value.state.label}</span>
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
        <button
          type="button"
          mix={on("click", () => log("Pressed Save Draft"))}
        >
          Save Draft
        </button>
      </div>
    )
  }
}

export { Example }
