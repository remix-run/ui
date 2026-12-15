import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

import { getLog } from "../../../shared/remix/log"

const speeds = [
  { value: "standard", label: "Standard", detail: "Free, 5 to 7 days" },
  { value: "express", label: "Express", detail: "$9, 2 days" },
  { value: "overnight", label: "Overnight", detail: "$24, next day" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const form = `${handle.id}-checkout`
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    name: "shipping",
    form,
    required: true,
    defaultValue: "standard",
  })

  return () => (
    <div data-slot="stack">
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Shipping speed</label>

          <div mix={group.group()}>
            <group.Context>
              {speeds.map(({ value, label, detail }) => {
                return (
                  <label data-slot="label" key={value}>
                    <button mix={group.root(value)}>
                      <span mix={group.indicator(value)} />
                    </button>
                    {label}
                    <span data-slot="hint">({detail})</span>
                  </label>
                )
              })}
              <group.FormInput values={speeds} />
            </group.Context>
          </div>
        </field.Context>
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
