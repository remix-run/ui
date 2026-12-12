import { ref, type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  const anchor = `${handle.id}-country`

  return () => (
    <>
      <button
        id={anchor}
        aria-label="Country"
        mix={[
          combobox.mix.trigger(),
          ref((node) => {
            trigger = node
          }),
        ]}
      >
        <span mix={combobox.mix.value()}>
          {combobox.value.label || "Select a country"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {combobox.content.present && (
        <div mix={combobox.mix.content({ anchor: `[id="${anchor}"]` })}>
          <div data-slot="row">
            <Icon icon={Search} />
            <input
              autofocus
              aria-label="Search countries"
              placeholder="Search…"
              mix={combobox.mix.input()}
            />
          </div>
          <div mix={combobox.mix.empty()}>No countries found.</div>
          <div mix={combobox.mix.list()}>
            {countries.map(({ value, label }) => {
              const indicator = { item: combobox.api.internal.keyOf(value) }
              return (
                <div key={value} mix={combobox.mix.item({ value, label })}>
                  {label}
                  {combobox.itemIndicator(indicator).present && (
                    <span mix={combobox.mix.itemIndicator(indicator)}>
                      <Icon icon={Check} />
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
