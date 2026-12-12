import { on, type Handle } from "@remix-run/component"
import { createPopover, createPopoverController } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { input } from "@ui-sdk/remix/input"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const controller = createPopoverController()
  const popover = createPopover(handle, {
    controller,
    onPresent: () => handle.update(),
  })

  return () => (
    <>
      <button mix={popover.mix.trigger()}>Edit Profile</button>
      {popover.content().present && (
        <div mix={popover.mix.content()}>
          <h2 mix={popover.mix.title()}>Edit profile</h2>
          <p mix={popover.mix.description()}>Your name shows on your posts.</p>
          <form
            data-slot="stack"
            mix={on("submit", (event) => {
              event.preventDefault()
              log(`Saved ${new FormData(event.currentTarget).get("name")}`)
              controller.close()
            })}
          >
            <div mix={field.mix.root()}>
              <label mix={field.mix.label()}>Name</label>
              <input
                name="name"
                required
                mix={[
                  field.mix.control(),
                  input({ defaultValue: "Hollis Grant" }),
                ]}
              />
            </div>
            <div data-slot="row">
              <button mix={popover.mix.close()}>Cancel</button>
              <button type="submit" data-variant="solid">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}

export { Example }
