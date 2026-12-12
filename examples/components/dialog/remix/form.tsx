import { useLog } from "../../../shared/remix/log"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const dialog = createDialog(handle, {
    onOpenChange: (open, details) => {
      if (!open) {
        log(
          details.returnValue
            ? `Saved as ${details.returnValue}`
            : `Closed (${details.reason})`
        )
      }
    },
    onChange: () => handle.update(),
  })
  const field = createField(handle)
  const input = createInput(handle, {
    defaultValue: "Shipping updates for spring",
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={dialog.mix.trigger()}>New Article</button>
      {dialog.backdrop().present ? <div mix={dialog.mix.backdrop()} /> : null}
      {dialog.content().present ? (
        <div mix={dialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>New article</h2>
            <p mix={dialog.mix.description()}>
              Save it as a draft or publish it now.
            </p>
          </div>
          <form data-slot="stack" method="dialog">
            <div mix={field.mix.root()}>
              <label mix={field.mix.label()}>Title</label>
              <input
                required={true}
                mix={[field.mix.control(), input.mix.root()]}
              />
            </div>
            <div data-slot="row">
              <button type="submit" value="draft">
                Save Draft
              </button>
              <button data-variant="solid" type="submit" value="published">
                Publish
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  )
}

export { Example }
