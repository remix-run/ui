import { type Handle, on } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const methods = [
  { value: "standard", label: "Standard" },
  { value: "express", label: "Express" },
  { value: "overnight", label: "Overnight" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle, {
    name: "shipping",
  })

  const select = createSelect(handle, {
    items: methods,
    name: "shipping",
    required: true,
    placeholder: "Select a shipping method",
  })

  return () => {
    const value = select.value()
    return (
      <form
        data-slot="stack"
        mix={on("submit", (event) => {
          event.preventDefault()
          log(
            `Submitted shipping=${new FormData(event.currentTarget).get("shipping")}`
          )
        })}
      >
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Shipping method</label>
            <button mix={select.trigger()}>
              <span mix={value}>
                {value.state.label || "Select a shipping method"}
              </span>
              <Icon icon={ChevronDown} />
            </button>
            <div mix={select.content()}>
              {methods.map((item) => {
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
            <p mix={field.description()}>
              Express arrives in two business days.
            </p>
            <div mix={field.error({ match: "valueMissing" })}>
              Choose a shipping method.
            </div>
            <select.FormInput />
          </field.Context>
        </div>
        <button type="submit" data-variant="solid">
          Continue
        </button>
      </form>
    )
  }
}

export { Example }
