import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const languages = [
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "ja", label: "Japanese" },
  { value: "pt", label: "Portuguese" },
  { value: "es", label: "Spanish" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const select = createSelect(handle, {
    items: languages,
    multiple: true,
    defaultValue: ["en", "ja"],
    placeholder: "Select languages",
    onValueChange: (value) => log(`value: ${JSON.stringify(value)}`),
  })

  return () => {
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Languages</label>
          <button mix={select.trigger()}>
            <span mix={value}>
              {value.state.placeholder
                ? "Select languages"
                : value.state.labels.length > 2
                  ? `${value.state.labels[0]} and ${value.state.labels.length - 1} more`
                  : value.state.label}
            </span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {languages.map((item) => {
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
