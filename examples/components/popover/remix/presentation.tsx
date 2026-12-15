import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"

function Example(handle: Handle) {
  const popover = createPopover(handle, {
    presentation: "sheet",
  })
  const field = createField(handle)
  const reminder = createInput(handle, {
    defaultValue: "Send the Q3 roadmap",
  })

  return () => (
    <>
      <button mix={popover.trigger()}>Add Reminder</button>
      <div mix={popover.viewport()}>
        <div mix={popover.content()}>
          <h2 mix={popover.title()}>New reminder</h2>
          <p mix={popover.description()}>
            We'll notify you at the time you pick.
          </p>
          <div mix={field}>
            <field.Context>
              <label mix={field.label()}>Remind me to</label>
              <input mix={reminder} />
            </field.Context>
          </div>
          <div data-slot="row">
            <button mix={popover.close()}>Cancel</button>
            <button data-variant="solid" mix={popover.close()}>
              Save
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export { Example }
