import { Check, ChevronDown, X } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createCombobox } from "@ui-sdk/remix/combobox"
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
const interests = ["Design", "Engineering", "Marketing", "Research", "Sales"]
function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle, { name: "country" })
  const combobox = createCombobox(handle, {
    required: true,
    itemToLabel: countryLabel,
    name: field.state.name,
    onChange: () => handle.update(),
  })
  const field1 = createField(handle, { name: "interests" })
  const combobox2 = createCombobox(handle, {
    multiple: true,
    defaultValue: ["Design"],
    name: field1.state.name,
    onChange: () => handle.update(),
  })
  return () => (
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
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Country</label>

        <div data-slot="row">
          <input
            placeholder="Search countries…"
            mix={[field.mix.control(), combobox.mix.input()]}
          />
          <button aria-label="Show countries" mix={combobox.mix.trigger()}>
            <Icon icon={ChevronDown} />
          </button>
        </div>
        {combobox.content().present ? (
          <div mix={combobox.mix.content()}>
            <div mix={combobox.mix.empty()}>No countries found.</div>
            <div mix={combobox.mix.list()}>
              {countries.map((country) => (
                <div
                  key={country.value}
                  mix={combobox.mix.item({
                    value: country.value,
                    label: country.label,
                  })}
                >
                  {country.label}
                  {combobox.itemIndicator({
                    item: combobox.api.internal.keyOf(country.value),
                  }).present ? (
                    <span
                      mix={combobox.mix.itemIndicator({
                        item: combobox.api.internal.keyOf(country.value),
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
        {combobox.formInput.present && (
          <>
            <textarea mix={combobox.mix.formInput()} />
            {combobox.state.multiple &&
              (combobox.api.internal.serialized() as string[]).map((value) => (
                <input
                  key={value}
                  mix={combobox.mix.valueInput(value, { id: value })}
                />
              ))}
          </>
        )}

        <p mix={field.mix.description()}>Where we ship your order.</p>
        <div>
          {field.error({ match: "valueMissing" }).present ? (
            <div mix={field.mix.error({ match: "valueMissing" })}>
              Choose a country.
            </div>
          ) : null}
        </div>
      </div>
      <div mix={field1.mix.root()}>
        <label mix={field1.mix.label()}>Interests</label>

        <div mix={combobox2.mix.chips()}>
          {(combobox2.value.value as string[]).map((interest) => (
            <div
              key={interest}
              mix={combobox2.mix.chip({ id: interest, value: interest })}
            >
              {interest}
              <button
                aria-label={`Remove ${interest}`}
                mix={combobox2.mix.chipRemove({
                  id: combobox2.api.internal.keyOf(interest),
                  value: interest,
                })}
              >
                <Icon icon={X} />
              </button>
            </div>
          ))}

          <input
            placeholder="Add interests…"
            mix={[field1.mix.control(), combobox2.mix.input()]}
          />
        </div>
        {combobox2.content().present ? (
          <div mix={combobox2.mix.content()}>
            <div mix={combobox2.mix.list()}>
              {interests.map((interest) => (
                <div
                  key={interest}
                  mix={combobox2.mix.item({ value: interest })}
                >
                  {interest}
                  {combobox2.itemIndicator({
                    item: combobox2.api.internal.keyOf(interest),
                  }).present ? (
                    <span
                      mix={combobox2.mix.itemIndicator({
                        item: combobox2.api.internal.keyOf(interest),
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
        {combobox2.formInput.present && (
          <>
            <textarea mix={combobox2.mix.formInput()} />
            {combobox2.state.multiple &&
              (combobox2.api.internal.serialized() as string[]).map((value) => (
                <input
                  key={value}
                  mix={combobox2.mix.valueInput(value, { id: value })}
                />
              ))}
          </>
        )}
      </div>
      <div data-slot="row">
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  )
}

export { Example }
