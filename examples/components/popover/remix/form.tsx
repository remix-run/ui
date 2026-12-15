import { on, type Handle } from "remix/component"
import { createPopover, createPopoverController } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  const name = createInput(handle, { defaultValue: "Hollis Grant" })
  const controller = createPopoverController()
  const popover = createPopover(handle, {
    controller,
  })

  return () => (
    <>
      <button mix={popover.trigger()}>Edit Profile</button>
      <div mix={popover.content()}>
        <h2 mix={popover.title()}>Edit profile</h2>
        <p mix={popover.description()}>Your name shows on your posts.</p>
        <form
          data-slot="stack"
          mix={on("submit", (event) => {
            event.preventDefault()
            log(`Saved ${new FormData(event.currentTarget).get("name")}`)
            controller.close()
          })}
        >
          <div mix={field}>
            <field.Context>
              <label mix={field.label()}>Name</label>
              <input name="name" required mix={name} />
            </field.Context>
          </div>
          <div data-slot="row">
            <button mix={popover.close()}>Cancel</button>
            <button type="submit" data-variant="solid">
              Save
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export { Example }
