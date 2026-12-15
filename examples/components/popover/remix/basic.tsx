import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createPopover } from "@ui-sdk/remix/popover"

function Example(handle: Handle) {
  const popover = createPopover(handle)
  const field = createField(handle)
  const link = createInput(handle, { defaultValue: "acme.app/d/q3-roadmap" })
  return () => (
    <>
      <button mix={popover.trigger()}>Share</button>
      <div mix={popover.content()}>
        <h2 mix={popover.title()}>Share this document</h2>
        <p mix={popover.description()}>Anyone with the link can view it.</p>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Link</label>
            <input readOnly mix={link} />
          </field.Context>
        </div>
        <div data-slot="row">
          <button mix={popover.close()}>Cancel</button>
          <button data-variant="solid" mix={popover.close()}>
            Copy Link
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
