import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const form = handle.id
  const quantityField = createField(handle)
  const tipField = createField(handle)
  const cardsField = createField(handle)
  const quantity = createNumberInput(handle, {
    name: "quantity",
    defaultValue: 2,
    min: 1,
  })
  const tip = createNumberInput(handle, {
    name: "tip",
    defaultValue: 4.5,
    min: 0,
    step: 0.5,
    format: { style: "currency", currency: "USD" },
  })
  const cards = createNumberInput(handle, {
    name: "gift-cards",
    form,
    defaultValue: 0,
    min: 0,
  })

  return () => (
    <div data-slot="stack">
      <form
        id={form}
        data-slot="stack"
        mix={on("submit", (event) => {
          event.preventDefault()
          const data = [...new FormData(event.currentTarget)].map(
            ([name, value]) => `${name}=${value}`
          )
          log(`Submitted ${data.join(", ")}`)
        })}
      >
        <div mix={quantityField.mix.root()}>
          <label mix={quantityField.mix.label()}>Quantity</label>
          <div mix={quantity.mix.root()}>
            <input mix={quantity.mix.hiddenInput()} />
            <div mix={quantity.mix.group()}>
              <button aria-label="Decrease" mix={quantity.mix.decrement()}>
                <Icon icon={Minus} />
              </button>
              <input
                mix={[quantityField.mix.control(), quantity.mix.control()]}
              />
              <button aria-label="Increase" mix={quantity.mix.increment()}>
                <Icon icon={Plus} />
              </button>
            </div>
          </div>
        </div>
        <div mix={tipField.mix.root()}>
          <label mix={tipField.mix.label()}>Tip</label>
          <div mix={tip.mix.root()}>
            <input mix={tip.mix.hiddenInput()} />
            <div mix={tip.mix.group()}>
              <button aria-label="Decrease" mix={tip.mix.decrement()}>
                <Icon icon={Minus} />
              </button>
              <input mix={[tipField.mix.control(), tip.mix.control()]} />
              <button aria-label="Increase" mix={tip.mix.increment()}>
                <Icon icon={Plus} />
              </button>
            </div>
          </div>
        </div>
      </form>
      <div mix={cardsField.mix.root()}>
        <label mix={cardsField.mix.label()}>Gift cards</label>
        <div mix={cards.mix.root()}>
          <input mix={cards.mix.hiddenInput()} />
          <div mix={cards.mix.group()}>
            <button aria-label="Decrease" mix={cards.mix.decrement()}>
              <Icon icon={Minus} />
            </button>
            <input mix={[cardsField.mix.control(), cards.mix.control()]} />
            <button aria-label="Increase" mix={cards.mix.increment()}>
              <Icon icon={Plus} />
            </button>
          </div>
        </div>
      </div>
      <div data-slot="row">
        <button type="reset" form={form}>
          Reset
        </button>
        <button type="submit" form={form} data-variant="solid">
          Save
        </button>
      </div>
    </div>
  )
}

export { Example }
