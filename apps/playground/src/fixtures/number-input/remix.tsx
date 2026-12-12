import { createRoot, on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createNumberInput } from "@ui-sdk/remix/number-input"
import {
  numberInputFixture as f,
  numberInputOptions,
  serialize,
} from "tests/fixtures/number-input.ts"

function Fixture(handle: Handle) {
  const options = numberInputOptions()
  let action = ""
  let commits: string[] = []
  let submitted = ""
  let quantity: number | null = options.quantity
  let syncing = false

  const report = (
    name: string,
    value: number | null,
    details: { cancel: () => void }
  ) => {
    if (options.cancel === name) {
      return details.cancel()
    }
    action = `${name}:${String(value)}`
    handle.update()
  }

  const commit = (name: string) => (value: number | null) => {
    commits = [...commits, `${name}:${String(value)}`]
    handle.update()
  }

  const shared = {
    wheel: options.wheel,
    disabled: options.disabled,
    readOnly: options.readOnly,
    locale: options.locale,
  }

  const qtyField = createField(handle, { name: f.quantity.name })
  const qtyOptions = () => ({
    ...shared,
    name: qtyField.state.name,
    min: f.quantity.min,
    max: f.quantity.max,
    required: options.required,
    ...(options.controlled
      ? { value: quantity }
      : { defaultValue: options.quantity }),
    onValueChange: (
      value: number | null,
      details: { cancel: () => void; canceled: boolean }
    ) => {
      report(f.quantity.name, value, details)
      if (!details.canceled) {
        quantity = value
        handle.update()
      }
    },
    onValueCommit: commit(f.quantity.name),
  })
  const qty = createNumberInput(handle, {
    ...qtyOptions(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  const amountField = createField(handle)
  const amount = createNumberInput(handle, {
    ...shared,
    name: f.amount.name,
    defaultValue: f.amount.defaultValue,
    min: options.amountMin,
    step: f.amount.step,
    format: { style: "currency", currency: f.amount.currency },
    onValueChange: (value, details) => report(f.amount.name, value, details),
    onValueCommit: commit(f.amount.name),
  })

  return () => {
    if (options.controlled) {
      syncing = true
      try {
        qty.instance.setOptions({ ...qtyOptions(), id: qty.instance.id })
      } finally {
        syncing = false
      }
    }
    return (
      <div class="fixture">
        <button>Before</button>
        <form
          class="form"
          aria-label={f.formLabel}
          mix={on("submit", (event) => {
            event.preventDefault()
            submitted = serialize(event.currentTarget)
            handle.update()
          })}
        >
          <div mix={qtyField.mix.root()}>
            <label mix={qtyField.mix.label()}>{f.quantity.label}</label>
            <div mix={qty.mix.root()}>
              <div class="number-input-group" mix={qty.mix.group()}>
                <button
                  aria-label={f.quantity.decrement}
                  mix={qty.mix.decrement()}
                >
                  −
                </button>
                <input
                  class="number-input-control"
                  mix={[qtyField.mix.control(), qty.mix.control()]}
                />
                <button
                  aria-label={f.quantity.increment}
                  mix={qty.mix.increment({
                    disabled: options.disabledIncrement,
                  })}
                >
                  +
                </button>
              </div>
              <input mix={qty.mix.hiddenInput()} />
            </div>
            <p mix={qtyField.mix.description()}>{f.quantity.description}</p>
          </div>

          <div mix={amountField.mix.root()}>
            <label mix={amountField.mix.label()}>{f.amount.label}</label>
            <div mix={amount.mix.root()}>
              <span class="number-input-scrub" mix={amount.mix.scrubArea()}>
                {f.amount.scrub}
              </span>
              <div class="number-input-group" mix={amount.mix.group()}>
                <button
                  aria-label={f.amount.decrement}
                  mix={amount.mix.decrement()}
                >
                  −
                </button>
                <input
                  class="number-input-control"
                  mix={[amountField.mix.control(), amount.mix.control()]}
                />
                <button
                  aria-label={f.amount.increment}
                  mix={amount.mix.increment()}
                >
                  +
                </button>
              </div>
              <input mix={amount.mix.hiddenInput()} />
            </div>
          </div>

          <div class="row">
            <button type="submit">Save</button>
            <button type="reset">Reset</button>
          </div>
        </form>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Committed">
          {commits.join(" ")}
        </output>
        <output role="status" aria-label="Submitted">
          {submitted}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
