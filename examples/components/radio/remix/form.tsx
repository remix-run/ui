import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

import { useLog } from "../../../shared/remix/log"

const speeds = [
  { value: "standard", label: "Standard", detail: "Free, 5 to 7 days" },
  { value: "express", label: "Express", detail: "$9, 2 days" },
  { value: "overnight", label: "Overnight", detail: "$24, next day" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const form = `${handle.id}-checkout`
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    name: "shipping",
    form,
    required: true,
    defaultValue: "standard",
    onPresent: () => handle.update(),
  })

  return () => (
    <div data-slot="stack">
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Shipping speed</label>

        <div mix={[field.mix.control(), group.mix.group()]}>
          {speeds.map(({ value, label, detail }) => (
            <label data-slot="label" key={value}>
              <button mix={group.mix.root(value)}>
                {group.indicator(value).present && (
                  <span mix={group.mix.indicator(value)} />
                )}
              </button>
              {label}
              <span data-slot="hint">({detail})</span>
            </label>
          ))}
          {speeds.map(({ value }) => (
            <input key={value} mix={group.mix.input(value)} />
          ))}
        </div>
      </div>
      <form
        id={form}
        data-slot="row"
        mix={on("submit", (event) => {
          event.preventDefault()
          log(
            `Submitted shipping=${new FormData(event.currentTarget).get("shipping")}`
          )
        })}
      >
        <button type="submit" data-variant="solid">
          Continue
        </button>
        <button type="reset">Reset</button>
      </form>
    </div>
  )
}

export { Example }
