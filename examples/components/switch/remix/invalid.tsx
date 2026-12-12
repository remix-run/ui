import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createSwitch } from "@ui-sdk/remix/switch"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle, { onChange: () => handle.update() })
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
      <div mix={field.mix.root()}>
        <div data-slot="row">
          <div data-slot="stack">
            <label mix={field.mix.label()}>Two-factor authentication</label>
            <p mix={field.mix.description()}>
              Required for admins of this workspace.
            </p>
          </div>
          <button mix={[field.mix.control(), auth.mix.root()]}>
            <span mix={auth.mix.thumb()} />
          </button>
          <input mix={auth.mix.input()} />
        </div>
        {field.error(error).present && (
          <p mix={field.mix.error(error)}>Turn this on to continue.</p>
        )}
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
