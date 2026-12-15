import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const fonts = [
  {
    type: "group" as const,
    label: "Sans serif",
    items: [
      { value: "inter", label: "Inter" },
      { value: "geist", label: "Geist" },
    ],
  },
  {
    type: "group" as const,
    label: "Serif",
    items: [
      { value: "source-serif", label: "Source Serif" },
      { value: "lora", label: "Lora" },
    ],
  },
  {
    type: "group" as const,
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
  })

  return () => {
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Font</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label || "Select a font"}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {fonts.map((group, index) => {
              const listGroup = select.group({ id: group.label })
              return [
                index > 0 && (
                  <div
                    key={group.label + "-separator"}
                    mix={select.separator()}
                  />
                ),
                <div key={group.label} mix={listGroup}>
                  <div mix={listGroup.label()}>{group.label}</div>
                  {group.items.map((item) => {
                    const option = listGroup.item({
                      value: item.value,
                      label: item.label,
                    })
                    return (
                      <div key={item.value} mix={option}>
                        {item.label}
                        <span mix={option.indicator()}>
                          <Icon icon={Check} />
                        </span>
                      </div>
                    )
                  })}
                </div>,
              ]
            })}
          </div>
        </field.Context>
      </div>
    )
  }
}

export { Example }
