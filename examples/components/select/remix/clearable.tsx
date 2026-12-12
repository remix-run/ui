import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown, X } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const select = createSelect(handle, {
    items: people,
    defaultValue: "ines",
    placeholder: "Unassigned",
    onValueChange: (value, details) =>
      log(`value: ${JSON.stringify(value)} (${details.reason})`),
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Assignee</label>
      <div data-slot="row">
        <button mix={[field.mix.control(), select.mix.trigger()]}>
          <span mix={select.mix.value()}>
            {select.value.label || "Unassigned"}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {select.clear.present && (
          <button aria-label="Clear assignee" mix={select.mix.clear()}>
            <Icon icon={X} />
          </button>
        )}
      </div>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {people.map((item) => (
            <div
              key={item.value}
              mix={select.mix.item({ value: item.value, label: item.label })}
            >
              {item.label}
              {select.itemIndicator({
                id: item.value,
                item: item.value,
              }).present && (
                <span
                  mix={select.mix.itemIndicator({
                    id: item.value,
                    item: item.value,
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { Example }
