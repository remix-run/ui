import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"

import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const options = [
  {
    value: "all",
    label: "Everything",
    description: "Every message and update.",
  },
  {
    value: "mentions",
    label: "Mentions",
    description: "Only when someone mentions you.",
  },
  { value: "none", label: "Nothing", description: "Turn notifications off." },
]

function Example(handle: Handle) {
  const id = handle.id
  const field = createField(handle)
  const group = createRadioGroup(handle, {
    defaultValue: "mentions",
  })

  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Notify me about</label>

        <div mix={group.group()}>
          <group.Context>
            {options.map(({ value, label, description }) => {
              const root = group.root(value)
              return (
                <button
                  key={value}
                  mix={root}
                  aria-labelledby={`${id}-${value}-label`}
                  aria-describedby={`${id}-${value}-description`}
                >
                  <span data-slot="stack">
                    <span id={`${id}-${value}-label`}>{label}</span>
                    <span data-slot="hint" id={`${id}-${value}-description`}>
                      {description}
                    </span>
                  </span>
                  <Icon
                    icon={Check}
                    data-checked={root.state.checked ? "" : undefined}
                  />
                </button>
              )
            })}
          </group.Context>
        </div>
      </field.Context>
    </div>
  )
}

export { Example }
