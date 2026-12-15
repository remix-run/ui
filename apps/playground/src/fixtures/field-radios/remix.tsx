import { createRoot, on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createRadioGroup } from "@ui-sdk/remix/radio"
import {
  fieldRadiosFixture as f,
  fieldRadiosOptions,
} from "tests/fixtures/field.ts"

function RadioRow(
  handle: Handle<{
    value: string
    label: string
    fieldDisabled: boolean
    radioDisabled: boolean
    group: ReturnType<typeof createRadioGroup>
  }>
) {
  const field = createField(handle, {
    disabled: handle.props.fieldDisabled,
  })

  return () => {
    const { value, label, fieldDisabled, radioDisabled, group } = handle.props
    field.setOptions({ disabled: fieldDisabled })
    const disabled = radioDisabled || fieldDisabled

    const groupInput = group.input(value, { disabled })
    const groupIndicator = group.indicator(value)
    return (
      <div class="row" mix={field.root()}>
        <button
          class="radio"
          mix={[field.control(), group.root(value, { disabled })]}
        >
          {groupIndicator.present ? (
            <span class="radio-indicator" mix={groupIndicator} />
          ) : null}
        </button>
        {groupInput.present ? <input mix={groupInput} /> : null}
        <label mix={field.label()}>{label}</label>
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const { disabledField } = fieldRadiosOptions()
  let firstDisabled = false

  const groupField = createField(handle)
  const group = createRadioGroup(handle, {
    name: f.name,
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div mix={groupField.root()}>
        <label mix={groupField.label()}>{f.label}</label>
        <div class="form" mix={[groupField.control(), group.group()]}>
          {f.sizes.map((size, index) => (
            <RadioRow
              key={size.value}
              value={size.value}
              label={size.label}
              fieldDisabled={index === 0 && disabledField}
              radioDisabled={index === 0 && firstDisabled}
              group={group}
            />
          ))}
        </div>
      </div>
      <button>After</button>
      <button
        mix={on("click", () => {
          firstDisabled = !firstDisabled
          handle.update()
        })}
      >
        {f.disableFirst}
      </button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
