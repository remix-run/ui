import { Check, ChevronDown } from "lucide"
import { useLog } from "../../../shared/remix/log"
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

function Example(handle: Handle) {
  let value: string | null = "fr"
  function setValue(next: typeof value) {
    value = next
    update()
  }
  let query = "France"
  function setQuery(next: typeof query) {
    query = next
    update()
  }
  let open = false
  function setOpen(next: typeof open) {
    open = next
    update()
  }
  const log = useLog(handle)
  const comboboxOptions = () =>
    ({
      value,
      query,
      itemToLabel: countryLabel,
      onValueChange: (next, details) => {
        setValue(next)
        log(`value: ${next} (${details.reason})`)
      },
      onQueryChange: (next, details) => {
        setQuery(next)
        log(`query: “${next}” (${details.reason})`)
      },
      open,
      onOpenChange: (next, details) => {
        setOpen(next)
        log(`open: ${next} (${details.reason})`)
      },
      debug: true,
    }) satisfies NonNullable<Parameters<typeof createCombobox>[1]>
  const combobox = createCombobox(handle, {
    ...comboboxOptions(),
    onChange: () => handle.update(),
  })
  function update() {
    combobox.instance.setOptions({
      ...comboboxOptions(),
      id: combobox.instance.id,
    })
    handle.update()
  }
  return () => (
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
    </div>
  )
}

export { Example }
