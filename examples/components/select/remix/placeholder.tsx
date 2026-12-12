import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sizes = ["Extra small", "Small", "Medium", "Large", "Extra large"]

const wraps = ["Paper", "Ribbon", "Box"]

function Picker(
  handle: Handle<{ label: string; choices: string[]; placeholder: string }>
) {
  const { label, choices, placeholder } = handle.props
  const field = createField(handle)
  const select = createSelect(handle, {
    items: choices,
    placeholder,
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>{label}</label>
      <button mix={[field.mix.control(), select.mix.trigger()]}>
        <span mix={select.mix.value()}>
          {select.value.label || placeholder}
        </span>
        <Icon icon={ChevronDown} />
      </button>
      {select.content.present && (
        <div mix={select.mix.content()}>
          {choices.map((choice) => (
            <div
              key={choice}
              mix={select.mix.item({ value: choice, label: choice })}
            >
              {choice}
              {select.itemIndicator({
                id: choice,
                item: choice,
              }).present && (
                <span
                  mix={select.mix.itemIndicator({
                    id: choice,
                    item: choice,
                  })}
                >
                  <Icon icon={Check} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Example() {
  return () => (
    <div data-slot="stack">
      <Picker label="Size" choices={sizes} placeholder="Select a size" />
      <Picker label="Gift wrap" choices={wraps} placeholder="None" />
    </div>
  )
}
export { Example }
