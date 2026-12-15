import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createSwitch } from "@ui-sdk/remix/switch"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const auth = createSwitch(handle, { name: "two-factor", required: true })
  const error = { match: "valueMissing" as const }
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(
          `Submitted two-factor=${new FormData(event.currentTarget).get("two-factor")}`
        )
      })}
    >
      <div mix={field}>
        <field.Context>
          <div data-slot="row">
            <div data-slot="stack">
              <label mix={field.label()}>Two-factor authentication</label>
              <p mix={field.description()}>
                Required for admins of this workspace.
              </p>
            </div>
            <button mix={auth}>
              <span mix={auth.thumb()} />
            </button>
            <auth.FormInput />
          </div>
          <p mix={field.error(error)}>Turn this on to continue.</p>
        </field.Context>
      </div>
      <div data-slot="row">
        <button type="submit" data-variant="solid">
          Continue
        </button>
      </div>
    </form>
  )
}

export { Example }
