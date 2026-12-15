import { Check, ChevronDown } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

const countries = [
  { value: "ar", label: "Argentina" },
  { value: "au", label: "Australia" },
  { value: "at", label: "Austria" },
  { value: "be", label: "Belgium" },
  { value: "br", label: "Brazil" },
  { value: "ca", label: "Canada" },
  { value: "cl", label: "Chile" },
  { value: "dk", label: "Denmark" },
  { value: "fi", label: "Finland" },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "gr", label: "Greece" },
  { value: "jp", label: "Japan" },
  { value: "nl", label: "Netherlands" },
  { value: "es", label: "Spain" },
  { value: "se", label: "Sweden" },
  { value: "ch", label: "Switzerland" },
]

const countryLabel = (value: string) =>
  countries.find((country) => country.value === value)?.label ?? value

function Example(handle: Handle) {
  let value: string | null = "fr"
  function setValue(next: typeof value) {
    value = next
    handle.update()
  }
  let query = "France"
  let open = false
  function setOpen(next: typeof open) {
    open = next
    handle.update()
  }
  const log = getLog(handle)

  const combobox = createCombobox(handle, {
    value,
    query,
    itemToLabel: countryLabel,
    onValueChange: (next, details) => {
      setValue(next)
      log(`value: ${next} (${details.reason})`)
    },
    onQueryChange: (next, details) => {
      query = next
      handle.update()
      log(`query: “${next}” (${details.reason})`)
    },
    open,
    onOpenChange: (next, details) => {
      setOpen(next)
      log(`open: ${next} (${details.reason})`)
    },
    debug: true,
  })
  return () => {
    combobox.setOptions({ value, query, open })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              setValue("jp")
            })}
          >
            Choose Japan
          </button>
          <button
            type="button"
            mix={on("click", () => {
              setOpen(true)
            })}
          >
            Open
          </button>
        </div>

        <div data-slot="stack">
          <label mix={combobox.label()}>Country</label>
          <div data-slot="row">
            <input placeholder="Search countries…" mix={combobox.input()} />
            <button aria-label="Show countries" mix={combobox.trigger()}>
              <Icon icon={ChevronDown} />
            </button>
          </div>
        </div>
        <div mix={combobox.content()}>
          <div mix={combobox.empty()}>No countries found.</div>
          <div mix={combobox.list()}>
            {countries.map((country) => {
              const option = combobox.item({
                value: country.value,
                label: country.label,
              })
              return (
                <div key={country.value} mix={option}>
                  {country.label}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }
}

export { Example }
