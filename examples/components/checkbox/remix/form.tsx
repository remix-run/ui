import { Check } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const termsField = createField(handle)
  const terms = createCheckbox(handle, {
    name: "terms",
    value: "yes",
    required: true,
  })
  const newsletterField = createField(handle)
  const newsletter = createCheckbox(handle, {
    name: "newsletter",
    value: "weekly",
    defaultChecked: true,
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
      <div mix={termsField}>
        <termsField.Context>
          <button mix={terms}>
            <span mix={terms.indicator()}>
              <Icon icon={Check} />
            </span>
          </button>
          <terms.FormInput />
          <div data-slot="stack">
            <label mix={termsField.label()}>Accept terms and conditions</label>
            <p mix={termsField.description()}>
              You agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </termsField.Context>
      </div>
      <div mix={newsletterField}>
        <newsletterField.Context>
          <button mix={newsletter}>
            <span mix={newsletter.indicator()}>
              <Icon icon={Check} />
            </span>
          </button>
          <newsletter.FormInput />
          <div data-slot="stack">
            <label mix={newsletterField.label()}>
              Send me the weekly newsletter
            </label>
            <p mix={newsletterField.description()}>
              Product news and tips, once a week. Unsubscribe anytime.
            </p>
          </div>
        </newsletterField.Context>
      </div>
      <div data-slot="row">
        <button type="submit">Create Account</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  )
}

export { Example }
