import type { Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Notify me about</label>

      <div mix={[field.mix.control(), group.mix.group()]}>
        {options.map(({ value, label, description }) => (
          <button
            key={value}
            mix={group.mix.root(value)}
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
              data-checked={group.root(value).checked ? "" : undefined}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export { Example }
