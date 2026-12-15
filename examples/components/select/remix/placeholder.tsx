import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sizes = ["Extra small", "Small", "Medium", "Large", "Extra large"]

const wraps = ["Paper", "Ribbon", "Box"]

function Picker(
  handle: Handle<{ label: string; choices: string[]; placeholder: string }>
) {
  const field = createField(handle)
  const select = createSelect(handle, {
    items: handle.props.choices,
    placeholder: handle.props.placeholder,
  })
  return () => {
    const { label, choices, placeholder } = handle.props
    select.setOptions({ items: choices, placeholder })
    const value = select.value()
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>{label}</label>
          <button mix={select.trigger()}>
            <span mix={value}>{value.state.label || placeholder}</span>
            <Icon icon={ChevronDown} />
          </button>
          <div mix={select.content()}>
            {choices.map((choice) => {
              const option = select.item({ value: choice, label: choice })
              return (
                <div key={choice} mix={option}>
                  {choice}
                  <span mix={option.indicator()}>
                    <Icon icon={Check} />
                  </span>
                </div>
              )
            })}
          </div>
        </field.Context>
      </div>
    )
  }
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
