import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"

function Example(handle: Handle) {
  const rename = createPopover(handle)
  const publish = createPopover(handle)
  const status = createPopover(handle)
  const field = createField(handle)
  const name = createInput(handle, { defaultValue: "Q3 roadmap.pdf" })
  const publishFocus = { initialFocus: "[data-autofocus]" }
  const statusFocus = { initialFocus: "none", finalFocus: "none" } as const
  return () => (
    <div data-slot="row">
      <button mix={rename.trigger()}>Rename</button>
      <div mix={rename.content()}>
        <h2 mix={rename.title()}>Rename file</h2>
        <p mix={rename.description()}>Focus starts in the first field.</p>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Name</label>
            <input mix={name} />
          </field.Context>
        </div>
        <div data-slot="row">
          <button mix={rename.close()}>Cancel</button>
          <button data-variant="solid" mix={rename.close()}>
            Save
          </button>
        </div>
      </div>
      <button mix={publish.trigger()}>Publish</button>
      <div mix={publish.content(publishFocus)}>
        <h2 mix={publish.title()}>Publish changes?</h2>
        <p mix={publish.description()}>Focus starts on Publish, not Cancel.</p>
        <div data-slot="row">
          <button mix={publish.close()}>Cancel</button>
          <button data-autofocus="" data-variant="solid" mix={publish.close()}>
            Publish
          </button>
        </div>
      </div>
      <button mix={status.trigger()}>Status</button>
      <div mix={status.content(statusFocus)}>
        <h2 mix={status.title()}>All systems normal</h2>
        <p mix={status.description()}>Focus stays on the trigger.</p>
      </div>
    </div>
  )
}

export { Example }
