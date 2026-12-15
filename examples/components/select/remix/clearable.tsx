import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown, X } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const select = createSelect(handle, {
    items: people,
    defaultValue: "ines",
    placeholder: "Unassigned",
    onValueChange: (value, details) =>
      log(`value: ${JSON.stringify(value)} (${details.reason})`),
  })

  return () => {
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Assignee</label>
          <div data-slot="row">
            <button mix={select.trigger()}>
              <span mix={value}>{value.state.label || "Unassigned"}</span>
              <Icon icon={ChevronDown} />
            </button>
            <button aria-label="Clear assignee" mix={select.clear()}>
              <Icon icon={X} />
            </button>
          </div>
          <div mix={select.content()}>
            {people.map((item) => {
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
    )
  }
}

export { Example }
