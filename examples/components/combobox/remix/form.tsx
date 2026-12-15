import { Check, ChevronDown, X } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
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
const interests = ["Design", "Engineering", "Marketing", "Research", "Sales"]
function Example(handle: Handle) {
  const log = getLog(handle)
  const countryField = createField(handle, { name: "country" })
  const countryCombobox = createCombobox(handle, {
    required: true,
    itemToLabel: countryLabel,
    name: countryField.state.name,
  })
  const interestsField = createField(handle, { name: "interests" })
  const interestsCombobox = createCombobox(handle, {
    multiple: true,
    defaultValue: ["Design"],
    name: interestsField.state.name,
  })
  return () => {
    const selection = interestsCombobox.value()
    return (
      <form
        data-slot="stack"
        mix={on("submit", (event) => {
          event.preventDefault()
          const entries = [...new FormData(event.currentTarget)].map(
            ([name, value]) => `${name}=${value}`
          )
          log(`Submitted ${entries.join("&")}`)
        })}
      >
        <div mix={countryField}>
          <countryField.Context>
            <label mix={countryField.label()}>Country</label>

            <div data-slot="row">
              <input
                placeholder="Search countries…"
                mix={countryCombobox.input()}
              />
              <button
                aria-label="Show countries"
                mix={countryCombobox.trigger()}
              >
                <Icon icon={ChevronDown} />
              </button>
            </div>
            <div mix={countryCombobox.content()}>
              <div mix={countryCombobox.empty()}>No countries found.</div>
              <div mix={countryCombobox.list()}>
                {countries.map((country) => {
                  const option = countryCombobox.item({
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
            <countryCombobox.FormInput />

            <p mix={countryField.description()}>Where we ship your order.</p>
            <div>
              <div mix={countryField.error({ match: "valueMissing" })}>
                Choose a country.
              </div>
            </div>
          </countryField.Context>
        </div>
        <div mix={interestsField}>
          <interestsField.Context>
            <label mix={interestsField.label()}>Interests</label>

            <div mix={interestsCombobox.chips()}>
              {selection.state.value.map((interest) => {
                const chip = interestsCombobox.chip({ value: interest })
                return (
                  <div key={interest} mix={chip}>
                    {interest}
                    <button
                      aria-label={`Remove ${interest}`}
                      mix={chip.remove()}
                    >
                      <Icon icon={X} />
                    </button>
                  </div>
                )
              })}

              <input
                placeholder="Add interests…"
                mix={interestsCombobox.input()}
              />
            </div>
            <div mix={interestsCombobox.content()}>
              <div mix={interestsCombobox.list()}>
                {interests.map((interest) => {
                  const option = interestsCombobox.item({ value: interest })
                  return (
                    <div key={interest} mix={option}>
                      {interest}
                      <span mix={option.indicator()}>
                        <Icon icon={Check} />
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
            <interestsCombobox.FormInput />
          </interestsField.Context>
        </div>
        <div data-slot="row">
          <button type="submit">Submit</button>
          <button type="reset">Reset</button>
        </div>
      </form>
    )
  }
}

export { Example }
