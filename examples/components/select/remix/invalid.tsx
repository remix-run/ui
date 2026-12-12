import { type Handle, on } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const methods = [
  { value: "standard", label: "Standard" },
  { value: "express", label: "Express" },
  { value: "overnight", label: "Overnight" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle, {
    name: "shipping",
    onChange: () => handle.update(),
  })

  const select = createSelect(handle, {
    items: methods,
    name: "shipping",
    required: true,
    placeholder: "Select a shipping method",
    onChange: () => handle.update(),
  })

  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(
          `Submitted shipping=${new FormData(event.currentTarget).get("shipping")}`
        )
      })}
    >
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Shipping method</label>
        <button mix={[field.mix.control(), select.mix.trigger()]}>
          <span mix={select.mix.value()}>
            {select.value.label || "Select a shipping method"}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content.present && (
          <div mix={select.mix.content()}>
            {methods.map((item) => (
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
        <p mix={field.mix.description()}>
          Express arrives in two business days.
        </p>
        {field.error({ match: "valueMissing" }).present && (
          <div mix={field.mix.error({ match: "valueMissing" })}>
            Choose a shipping method.
          </div>
        )}
        {select.formInput.present && <textarea mix={select.mix.formInput()} />}
      </div>
      <button type="submit" data-variant="solid">
        Continue
      </button>
    </form>
  )
}

export { Example }
