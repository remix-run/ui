import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { button } from "@ui-sdk/remix/button"
import { on, type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const input = createInput(handle, {
    defaultValue: "ada@example.com",
    onChange: () => handle.update(),
  })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        const email = String(new FormData(event.currentTarget).get("email"))
        log(`Subscribed ${email}`)
      })}
    >
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Email</label>
        <input
          name="email"
          type="email"
          mix={[field.mix.control(), input.mix.root()]}
        />
      </div>
      <div data-slot="row">
        <button mix={button({ type: "submit" })}>Subscribe</button>
        <button mix={button({ type: "reset" })}>Reset</button>
      </div>
    </form>
  )
}

export { Example }
