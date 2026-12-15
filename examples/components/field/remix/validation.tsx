import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const email = createField(handle, {
    name: "email",
  })
  const emailInput = createInput(handle)
  const website = createField(handle, {
    name: "website",
  })
  const websiteInput = createInput(handle)
  const missing = { match: "valueMissing" } as const
  const wrongType = { match: "typeMismatch" } as const

  return () => {
    const description = email.description()
    const websiteError = website.error()
    return (
      <form
        data-slot="stack"
        mix={on("submit", (event) => {
          event.preventDefault()
          log(`Subscribed ${new FormData(event.currentTarget).get("email")}`)
        })}
      >
        <div mix={email}>
          <email.Context>
            <label mix={email.label()}>Email</label>
            <input
              type="email"
              required
              placeholder="hollis@example.com"
              mix={emailInput}
            />
            <p mix={description}>
              {description.state.valid
                ? "Looks good."
                : "We'll send you a confirmation link."}
            </p>
            <p mix={email.error(missing)}>Enter your email address.</p>
            <p mix={email.error(wrongType)}>
              Enter an email address like hollis@example.com.
            </p>
          </email.Context>
        </div>
        <div mix={website}>
          <website.Context>
            <label mix={website.label()}>Website</label>
            <input
              type="url"
              required
              placeholder="https://example.com"
              mix={websiteInput}
            />
            <p mix={websiteError}>{websiteError.state.message}</p>
          </website.Context>
        </div>
        <button type="submit" data-variant="solid">
          Subscribe
        </button>
      </form>
    )
  }
}

export { Example }
