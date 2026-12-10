import { createRoot, on, type Handle } from "@remix-run/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { label } from "@ui-sdk/remix/label"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { createRadioGroup } from "@ui-sdk/remix/radio"
import { createSlider } from "@ui-sdk/remix/slider"
import { labelFixture } from "tests/fixtures/label.ts"

const { email, plan, volume, terms, region, delivery, quantity } = labelFixture

function Group(
  handle: Handle<{
    group: typeof plan | typeof region | typeof delivery
    defaultValue?: string
    disabled?: boolean
    ariaLabel?: string
  }>
) {
  const rg = createRadioGroup(handle, {
    defaultValue: handle.props.defaultValue,
    disabled: handle.props.disabled,
  })
  return () => {
    const { group, ariaLabel } = handle.props
    return (
      <div
        id={group.id}
        class="radio-group"
        aria-label={ariaLabel}
        mix={rg.mix.group()}
      >
        {group.items.map((item) => (
          <button key={item.value} class="radio" mix={rg.mix.root(item.value)}>
            {item.label}
          </button>
        ))}
      </div>
    )
  }
}

function QuantityInput(handle: Handle) {
  const num = createNumberInput(handle, { defaultValue: quantity.defaultValue })
  return () => (
    <div id={quantity.id} mix={num.mix.root()}>
      <input mix={num.mix.control()} />
    </div>
  )
}

function Fixture(handle: Handle) {
  let shown = false
  const slider = createSlider(handle, { defaultValue: volume.defaultValue })
  const cb = createCheckbox(handle)

  return () => (
    <div class="fixture">
      <button>Before</button>

      <label for={email.id} mix={label({ htmlFor: email.id })}>
        {email.label}
      </label>
      <input id={email.id} />

      <label for={plan.id} mix={label({ htmlFor: plan.id })}>
        {plan.label}
      </label>
      <Group group={plan} defaultValue={plan.defaultValue} />

      <label for={volume.id} mix={label({ htmlFor: volume.id })}>
        {volume.label}
      </label>
      <div id={volume.id} class="slider" mix={slider.mix.root()}>
        <div mix={slider.mix.control()}>
          <div class="slider-track" mix={slider.mix.track()}>
            <div
              class="slider-thumb"
              mix={slider.mix.thumb({ index: 0, id: "0" })}
            >
              <input mix={slider.mix.thumbInput({ index: 0, id: "0" })} />
            </div>
          </div>
        </div>
      </div>

      <label mix={label()}>
        <button class="checkbox" mix={cb.mix.root()} />
        {terms.label}
      </label>

      <label for={region.id} mix={label({ htmlFor: region.id })}>
        {region.label}
      </label>
      <Group group={region} disabled />

      <label for={delivery.id} mix={label({ htmlFor: delivery.id })}>
        {delivery.label}
      </label>
      <Group group={delivery} ariaLabel={delivery.name} />

      <label for={quantity.id} mix={label({ htmlFor: quantity.id })}>
        {quantity.label}
      </label>
      {shown ? (
        <QuantityInput />
      ) : (
        <button
          mix={on("click", () => {
            shown = true
            handle.update()
          })}
        >
          {quantity.show}
        </button>
      )}

      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
