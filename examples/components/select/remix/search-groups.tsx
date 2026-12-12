import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const regions = [
  {
    label: "Americas",
    items: [
      { value: "br", label: "Brazil" },
      { value: "ca", label: "Canada" },
      { value: "mx", label: "Mexico" },
    ],
  },
  {
    label: "Europe",
    items: [
      { value: "fr", label: "France" },
      { value: "de", label: "Germany" },
      { value: "es", label: "Spain" },
    ],
  },
  {
    label: "Asia Pacific",
    items: [
      { value: "au", label: "Australia" },
      { value: "jp", label: "Japan" },
      { value: "sg", label: "Singapore" },
    ],
  },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: regions,
    placeholder: "Select a country",
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Country</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value.label || "Select a country"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          <input
            aria-label="Search countries"
            placeholder="Search countries…"
            mix={select.mix.input()}
          />
          {select.empty.present && (
            <div mix={select.mix.empty()}>No countries found.</div>
          )}
          <div mix={select.mix.list()}>
            {regions.map((group) => (
              <div
                key={group.label}
                mix={select.mix.group({ id: group.label })}
              >
                <div
                  mix={select.mix.groupLabel({
                    id: group.label,
                    group: group.label,
                  })}
                >
                  {group.label}
                </div>
                {group.items.map((item) => (
                  <div
                    key={item.value}
                    mix={select.mix.item({
                      value: item.value,
                      label: item.label,
                      group: group.label,
                    })}
                  >
                    <span
                      mix={select.mix.itemText({
                        id: item.value,
                        text: item.label,
                      })}
                    >
                      {select
                        .itemText({ id: item.value, text: item.label })
                        .segments.map((segment, index) =>
                          segment.match ? (
                            <b key={index}>{segment.text}</b>
                          ) : (
                            segment.text
                          )
                        )}
                    </span>
                    {select.itemIndicator({
                      id: item.value,
                      item: item.value,
                    }).present && (
                      <span
                        mix={select.mix.itemIndicator({
                          id: item.value,
                          item: item.value,
                        })}
                      >
                        <Icon icon={Check} />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export { Example }
