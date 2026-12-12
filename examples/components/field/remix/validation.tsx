import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { input } from "@ui-sdk/remix/input"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const email = createField(handle, {
    name: "email",
    onChange: () => handle.update(),
  })
  const website = createField(handle, {
    name: "website",
    onChange: () => handle.update(),
  })
  const missing = { match: "valueMissing" } as const
  const wrongType = { match: "typeMismatch" } as const

  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(`Subscribed ${new FormData(event.currentTarget).get("email")}`)
      })}
    >
      <div mix={email.mix.root()}>
        <label mix={email.mix.label()}>Email</label>
        <input
          name="email"
          type="email"
          required
          placeholder="hollis@example.com"
          mix={[email.mix.control(), input()]}
        />
        <p mix={email.mix.description()}>
          {email.description.valid
            ? "Looks good."
            : "We'll send you a confirmation link."}
        </p>
        {email.error(missing).present && (
          <p mix={email.mix.error(missing)}>Enter your email address.</p>
        )}
        {email.error(wrongType).present && (
          <p mix={email.mix.error(wrongType)}>
            Enter an email address like hollis@example.com.
          </p>
        )}
      </div>
      <div mix={website.mix.root()}>
        <label mix={website.mix.label()}>Website</label>
        <input
          name="website"
          type="url"
          required
          placeholder="https://example.com"
          mix={[website.mix.control(), input()]}
        />
        {website.error.present && (
          <p mix={website.mix.error()}>{website.error.message}</p>
        )}
      </div>
      <button type="submit" data-variant="solid">
        Subscribe
      </button>
    </form>
  )
}

export { Example }
