import { type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  const summary = {
    maxLabels: 2,
    getMoreLabel: (count: number) => `${count} more`,
  }

  return () => {
    const { value, labels } = combobox.value
    const overflow = combobox.chipsOverflow
    return (
      <>
        <div data-slot="stack">
          <label mix={combobox.mix.label()}>Countries</label>
          <div mix={combobox.mix.chips()}>
            {(value as string[]).map((country, index) => (
              <div
                key={country}
                mix={combobox.mix.chip({ id: country, value })}
              >
                {labels[index]}
                <button
                  aria-label={`Remove ${labels[index]}`}
                  mix={combobox.mix.chipRemove({ value: country })}
                >
                  <Icon icon={X} />
                </button>
              </div>
            ))}
            <span
              title={overflow.labels.join(", ")}
              mix={combobox.mix.chipsOverflow()}
            >
              +{overflow.count}
            </span>
            <input placeholder="Add…" mix={combobox.mix.input()} />
          </div>
          <p data-slot="hint">
            <span mix={combobox.mix.value(summary)}>
              {combobox.value(summary).label}
            </span>
          </p>
        </div>
        {combobox.content.present && (
          <div mix={combobox.mix.content()}>
            <div mix={combobox.mix.empty()}>No countries found.</div>
            <div mix={combobox.mix.list()}>
              {countries.map(({ value, label }) => {
                const part = { item: combobox.api.internal.keyOf(value) }
                return (
                  <div key={value} mix={combobox.mix.item({ value, label })}>
                    {label}
                    {combobox.itemIndicator(part).present && (
                      <span mix={combobox.mix.itemIndicator(part)}>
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
}

export { Example }
