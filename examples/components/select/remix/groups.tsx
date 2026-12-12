import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const fonts = [
  {
    label: "Sans serif",
    items: [
      { value: "inter", label: "Inter" },
      { value: "geist", label: "Geist" },
    ],
  },
  {
    label: "Serif",
    items: [
      { value: "source-serif", label: "Source Serif" },
      { value: "lora", label: "Lora" },
    ],
  },
  {
    label: "Monospace",
    items: [
      { value: "geist-mono", label: "Geist Mono" },
      { value: "jetbrains-mono", label: "JetBrains Mono" },
    ],
  },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: fonts,
    placeholder: "Select a font",
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Font</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value.label || "Select a font"}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {fonts.map((group, index) => [
            index > 0 && (
              <div
                key={group.label + "-separator"}
                mix={select.mix.separator()}
              />
            ),
            <div key={group.label} mix={select.mix.group({ id: group.label })}>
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
                  {item.label}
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
            </div>,
          ])}
        </div>
      )}
    </div>
  )
}

export { Example }
