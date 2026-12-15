import {
  createComboboxController,
  createCombobox,
} from "@ui-sdk/remix/combobox"
import { Check, ChevronDown } from "lucide"
import { getLog } from "../../../shared/remix/log"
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
const country = createComboboxController<string>()

function Example(handle: Handle) {
  const log = getLog(handle)
  const combobox = createCombobox(handle, {
    controller: country,
    itemToLabel: countryLabel,
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <button
          type="button"
          mix={on("click", async () => {
            const { reason } = await country.open()
            log(`Closed by ${reason}, with ${country.getValue() ?? "nothing"}`)
          })}
        >
          Open and Wait
        </button>
        <button
          type="button"
          mix={on("click", () => {
            country.focus()
            country.setQuery("sw")
            country.open()
          })}
        >
          Search “sw”
        </button>
        <button
          type="button"
          mix={on("click", () => {
            country.setValue("de")
          })}
        >
          Choose Germany
        </button>
        <button
          type="button"
          mix={on("click", () => {
            country.clear()
          })}
        >
          Clear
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
          {countries.map((item) => {
            const option = combobox.item({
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
      </div>
    </div>
  )
}

export { Example }
