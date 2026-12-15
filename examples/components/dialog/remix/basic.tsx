import { X } from "lucide"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle)
  const field = createField(handle)
  const input = createInput(handle, {
    defaultValue: "https://example.com/project",
  })
  return () => (
    <>
      <button mix={dialog.trigger()}>Share</button>
      <div mix={dialog.backdrop()} />
      <div mix={dialog.content()}>
        <div data-slot="stack">
          <h2 mix={dialog.title()}>Share link</h2>
          <p mix={dialog.description()}>
            Anyone who has this link will be able to view this.
          </p>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Link</label>
            <input readOnly={true} mix={input} />
          </field.Context>
        </div>
        <div data-slot="row">
          <button data-variant="solid" mix={dialog.close()}>
            Done
          </button>
        </div>
        <button aria-label="Close" mix={dialog.close()}>
          <Icon icon={X} />
        </button>
      </div>
    </>
  )
}

export { Example }
