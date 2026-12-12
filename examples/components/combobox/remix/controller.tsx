import {
  createComboboxController,
  createCombobox,
} from "@ui-sdk/remix/combobox"
import { Check, ChevronDown } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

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
  const log = useLog(handle)
  const combobox = createCombobox(handle, {
    controller: country,
    itemToLabel: countryLabel,
    onChange: () => handle.update(),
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
        <label mix={combobox.mix.label()}>Country</label>
        <div data-slot="row">
          <input placeholder="Search countries…" mix={combobox.mix.input()} />
          <button aria-label="Show countries" mix={combobox.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
      </div>
      {combobox.content().present ? (
        <div mix={combobox.mix.content()}>
          <div mix={combobox.mix.empty()}>No countries found.</div>
          <div mix={combobox.mix.list()}>
            {countries.map((item) => (
              <div
                key={item.value}
                mix={combobox.mix.item({
                  value: item.value,
                  label: item.label,
                })}
              >
                {item.label}
                {combobox.itemIndicator({
                  item: combobox.api.internal.keyOf(item.value),
                }).present ? (
                  <span
                    mix={combobox.mix.itemIndicator({
                      item: combobox.api.internal.keyOf(item.value),
                    })}
                  >
                    <Icon icon={Check} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
