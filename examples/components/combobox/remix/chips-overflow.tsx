import { type Handle } from "remix/component"
import { createCombobox } from "@ui-sdk/remix/combobox"
import { Check, X } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const countries = [
  { value: "ar", label: "Argentina", keywords: ["república argentina"] },
  { value: "au", label: "Australia", keywords: ["oz"] },
  { value: "at", label: "Austria", keywords: ["österreich"] },
  { value: "be", label: "Belgium", keywords: ["belgië", "belgique"] },
  { value: "br", label: "Brazil", keywords: ["brasil"] },
  { value: "ca", label: "Canada" },
  { value: "cl", label: "Chile" },
  { value: "dk", label: "Denmark", keywords: ["danmark"] },
  { value: "fi", label: "Finland", keywords: ["suomi"] },
  { value: "fr", label: "France" },
  { value: "de", label: "Germany", keywords: ["deutschland"] },
  { value: "gr", label: "Greece", keywords: ["hellas", "ελλάδα"] },
  { value: "jp", label: "Japan", keywords: ["nippon", "日本"] },
  { value: "nl", label: "Netherlands", keywords: ["holland", "nederland"] },
  { value: "es", label: "Spain", keywords: ["españa"] },
  { value: "se", label: "Sweden", keywords: ["sverige"] },
  {
    value: "ch",
    label: "Switzerland",
    keywords: ["schweiz", "suisse", "svizzera"],
  },
]

const countryLabel = (value: string) =>
  countries.find((country) => country.value === value)?.label ?? value

function Example(handle: Handle) {
  const combobox = createCombobox(handle, {
    multiple: true,
    defaultValue: ["fr", "jp", "se", "de", "ch"],
    itemToLabel: countryLabel,
  })
  const summary = {
    maxLabels: 2,
    getMoreLabel: (count: number) => `${count} more`,
  }

  return () => {
    const overflow = combobox.chipsOverflow()
    const comboboxValue = combobox.value(summary)
    const { value, labels } = comboboxValue.state
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.label()}>Countries</label>
          <div mix={combobox.chips()}>
            {value.map((country, index) => {
              const chip = combobox.chip({ value: country })
              return (
                <div key={country} mix={chip}>
                  {labels[index]}
                  <button
                    aria-label={`Remove ${labels[index]}`}
                    mix={chip.remove()}
                  >
                    <Icon icon={X} />
                  </button>
                </div>
              )
            })}
            <span title={overflow.state.labels.join(", ")} mix={overflow}>
              +{overflow.state.count}
            </span>
            <input placeholder="Add…" mix={combobox.input()} />
          </div>
          <p data-slot="hint">
            <span mix={comboboxValue}>{comboboxValue.state.label}</span>
          </p>
        </div>
        <div mix={combobox.content()}>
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
