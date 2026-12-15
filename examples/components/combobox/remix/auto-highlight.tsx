import { Check, ChevronDown } from "lucide"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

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
function Example(handle: Handle) {
  const combobox = createCombobox(handle, {
    autoHighlight: true,
  })
  return () => (
    <>
      <div data-slot="stack">
        <label mix={combobox.label()}>Country</label>
        <div data-slot="row">
          <input
            placeholder="Type “sw” and press Enter"
            mix={combobox.input()}
          />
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
    </>
  )
}

export { Example }
