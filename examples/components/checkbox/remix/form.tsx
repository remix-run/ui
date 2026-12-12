import { Check } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const checkbox = createCheckbox(handle, {
    name: "terms",
    value: "yes",
    required: true,
    onChange: () => handle.update(),
  })
  const field1 = createField(handle)
  const checkbox2 = createCheckbox(handle, {
    name: "newsletter",
    value: "weekly",
    defaultChecked: true,
    onChange: () => handle.update(),
  })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        const entries = [...new FormData(event.currentTarget)].map(
          ([name, value]) => `${name}=${value}`
        )
        log(
          entries.length
            ? `Submitted ${entries.join("&")}`
            : "Submitted nothing"
        )
      })}
    >
      <div mix={field.mix.root()}>
        <button mix={[field.mix.control(), checkbox.mix.root()]}>
          {checkbox.indicator().present ? (
            <span mix={checkbox.mix.indicator()}>
              <Icon icon={Check} />
            </span>
          ) : null}
        </button>
        {checkbox.input.present && <input mix={checkbox.mix.input()} />}
        <div data-slot="stack">
          <label mix={field.mix.label()}>Accept terms and conditions</label>
          <p mix={field.mix.description()}>
            You agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
      <div mix={field1.mix.root()}>
        <button mix={[field1.mix.control(), checkbox2.mix.root()]}>
          {checkbox2.indicator().present ? (
            <span mix={checkbox2.mix.indicator()}>
              <Icon icon={Check} />
            </span>
          ) : null}
        </button>
        {checkbox2.input.present && <input mix={checkbox2.mix.input()} />}
        <div data-slot="stack">
          <label mix={field1.mix.label()}>Send me the weekly newsletter</label>
          <p mix={field1.mix.description()}>
            Product news and tips, once a week. Unsubscribe anytime.
          </p>
        </div>
      </div>
      <div data-slot="row">
        <button type="submit">Create Account</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  )
}

export { Example }
