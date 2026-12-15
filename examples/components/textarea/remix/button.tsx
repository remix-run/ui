import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createInputController, createTextarea } from "@ui-sdk/remix/textarea"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createInputController()
  const field = createField(handle, { name: "message" })
  const message = createTextarea(handle, { controller })
  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        log(`Sent “${new FormData(event.currentTarget).get("message")}”`)
        controller.clear()
      })}
    >
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Message</label>
          <textarea
            name="message"
            required
            placeholder="Write a reply to Hollis Grant…"
            mix={message.root({ required: true })}
          />
        </field.Context>
      </div>
      <div data-slot="row">
        <button type="submit" data-variant="solid">
          Send Message
        </button>
      </div>
    </form>
  )
}

export { Example }
