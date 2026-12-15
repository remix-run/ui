import { getLog } from "../../../shared/remix/log"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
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
  })
  const field = createField(handle)
  const input = createInput(handle, {
    defaultValue: "Shipping updates for spring",
  })
  return () => (
    <>
      <button mix={dialog.trigger()}>New Article</button>
      <div mix={dialog.backdrop()} />
      <div mix={dialog.content()}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>New article</h2>
          <p mix={dialog.description()}>
            Save it as a draft or publish it now.
          </p>
        </div>
        <form data-slot="stack" method="dialog">
          <div mix={field}>
            <field.Context>
              <label mix={field.label()}>Title</label>
              <input required={true} mix={input} />
            </field.Context>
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
    </>
  )
}

export { Example }
