import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createButton } from "@ui-sdk/remix/button"
import { on, type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const input = createInput(handle, {
    defaultValue: "ada@example.com",
  })
  const submit = createButton(handle, { type: "submit" })
  const reset = createButton(handle, { type: "reset" })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        const email = String(new FormData(event.currentTarget).get("email"))
        log(`Subscribed ${email}`)
      })}
    >
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Email</label>
          <input name="email" type="email" mix={input} />
        </field.Context>
      </div>
      <div data-slot="row">
        <button mix={submit}>Subscribe</button>
        <button mix={reset}>Reset</button>
      </div>
    </form>
  )
}

export { Example }
