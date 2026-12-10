import { createRoot, on, type Handle } from "@remix-run/component"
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
  let syncing = false
  const field = createField(handle, {
    disabled: handle.props.fieldDisabled,
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  return () => {
    const { value, label, fieldDisabled, radioDisabled, group } = handle.props
    const disabled = radioDisabled || fieldDisabled
    syncing = true
    try {
      field.instance.setOptions({
        disabled: fieldDisabled,
        onChange: () => {
          if (!syncing) {
            handle.update()
          }
        },
      })
    } finally {
      syncing = false
    }

    return (
      <div class="row" mix={field.mix.root()}>
        <button
          class="radio"
          mix={[field.mix.control(), group.mix.root(value, { disabled })]}
        >
          {group.indicator(value).present ? (
            <span class="radio-indicator" mix={group.mix.indicator(value)} />
          ) : null}
        </button>
        {group.input(value, { disabled }).present ? (
          <input mix={group.mix.input(value, { disabled })} />
        ) : null}
        <label mix={field.mix.label()}>{label}</label>
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  const { disabledField } = fieldRadiosOptions()
  let firstDisabled = false

  const groupField = createField(handle, { onChange: () => handle.update() })
  const group = createRadioGroup(handle, {
    name: f.name,
    onChange: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div mix={groupField.mix.root()}>
        <label mix={groupField.mix.label()}>{f.label}</label>
        <div class="form" mix={[groupField.mix.control(), group.mix.group()]}>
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
