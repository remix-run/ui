import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import { Minus, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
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
        <div mix={quantityField}>
          <quantityField.Context>
            <label mix={quantityField.label()}>Quantity</label>
            <div mix={quantity}>
              <quantity.FormInput />
              <div mix={quantity.group()}>
                <button aria-label="Decrease" mix={quantity.decrement()}>
                  <Icon icon={Minus} />
                </button>
                <input mix={quantity.control()} />
                <button aria-label="Increase" mix={quantity.increment()}>
                  <Icon icon={Plus} />
                </button>
              </div>
            </div>
          </quantityField.Context>
        </div>
        <div mix={tipField}>
          <tipField.Context>
            <label mix={tipField.label()}>Tip</label>
            <div mix={tip}>
              <tip.FormInput />
              <div mix={tip.group()}>
                <button aria-label="Decrease" mix={tip.decrement()}>
                  <Icon icon={Minus} />
                </button>
                <input mix={tip.control()} />
                <button aria-label="Increase" mix={tip.increment()}>
                  <Icon icon={Plus} />
                </button>
              </div>
            </div>
          </tipField.Context>
        </div>
      </form>
      <div mix={cardsField}>
        <cardsField.Context>
          <label mix={cardsField.label()}>Gift cards</label>
          <div mix={cards}>
            <cards.FormInput />
            <div mix={cards.group()}>
              <button aria-label="Decrease" mix={cards.decrement()}>
                <Icon icon={Minus} />
              </button>
              <input mix={cards.control()} />
              <button aria-label="Increase" mix={cards.increment()}>
                <Icon icon={Plus} />
              </button>
            </div>
          </div>
        </cardsField.Context>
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
