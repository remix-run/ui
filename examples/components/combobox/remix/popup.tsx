import { ref, type Handle } from "remix/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Check, ChevronDown, Search } from "lucide"
import { Icon } from "../../../shared/remix/icon"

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
  let trigger: HTMLButtonElement | undefined
  const combobox = createCombobox(handle, {
    defaultValue: "jp",
    itemToLabel: countryLabel,
    onOpenChange(open) {
      if (open) {
        combobox.api.setQuery("")
      }
    },
    onOpenChangeComplete(open) {
      if (!open) {
        trigger?.focus()
      }
    },
  })
  return () => {
    const comboboxValue = combobox.value()
    return (
      <>
        <button
          aria-label="Country"
          mix={[
            combobox.trigger(),
            combobox.anchor(),
            ref((node) => {
              trigger = node
            }),
          ]}
        >
          <span mix={comboboxValue}>
            {comboboxValue.state.label || "Select a country"}
          </span>
          <Icon icon={ChevronDown} />
        </button>
        <div mix={combobox.content()}>
          <div data-slot="row">
            <Icon icon={Search} />
            <input
              autofocus
              aria-label="Search countries"
              placeholder="Search…"
              mix={combobox.input()}
            />
          </div>
          <div mix={combobox.empty()}>No countries found.</div>
          <div mix={combobox.list()}>
            {countries.map(({ value, label }) => {
              const option = combobox.item({ value, label })
              return (
                <div key={value} mix={option}>
                  {label}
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
}

export { Example }
