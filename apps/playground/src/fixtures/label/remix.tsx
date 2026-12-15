import { createRoot, on, type Handle } from "remix/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createLabel } from "@ui-sdk/remix/label"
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
        mix={rg.group()}
      >
        {group.items.map((item) => (
          <button key={item.value} class="radio" mix={rg.root(item.value)}>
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
    <div id={quantity.id} mix={num.root()}>
      <input mix={num.control()} />
    </div>
  )
}

function Fixture(handle: Handle) {
  let shown = false
  const emailLabel = createLabel(handle)
  const planLabel = createLabel(handle)
  const volumeLabel = createLabel(handle)
  const termsLabel = createLabel(handle)
  const regionLabel = createLabel(handle)
  const deliveryLabel = createLabel(handle)
  const quantityLabel = createLabel(handle)
  const slider = createSlider(handle, { defaultValue: volume.defaultValue })
  const cb = createCheckbox(handle)

  return () => {
    const thumb = slider.thumb({ index: 0 })
    return (
      <div class="fixture">
        <button>Before</button>

        <label for={email.id} mix={emailLabel.root()}>
          {email.label}
        </label>
        <input id={email.id} />

        <label for={plan.id} mix={planLabel.root()}>
          {plan.label}
        </label>
        <Group group={plan} defaultValue={plan.defaultValue} />

        <label for={volume.id} mix={volumeLabel.root()}>
          {volume.label}
        </label>
        <div id={volume.id} class="slider" mix={slider.root()}>
          <div mix={slider.control()}>
            <div class="slider-track" mix={slider.track()}>
              <div class="slider-thumb" mix={thumb}>
                <input mix={thumb.input()} />
              </div>
            </div>
          </div>
        </div>

        <label mix={termsLabel.root()}>
          <button class="checkbox" mix={cb.root()} />
          {terms.label}
        </label>

        <label for={region.id} mix={regionLabel.root()}>
          {region.label}
        </label>
        <Group group={region} disabled />

        <label for={delivery.id} mix={deliveryLabel.root()}>
          {delivery.label}
        </label>
        <Group group={delivery} ariaLabel={delivery.name} />

        <label for={quantity.id} mix={quantityLabel.root()}>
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
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
