import type { Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"

function Example(handle: Handle) {
  const popover = createPopover(handle)
  const field = createField(handle)
  const email = createInput(handle)

  return () => (
    <>
      <button mix={popover.trigger({ shortcut: "mod+i" })}>
        Invite
        <kbd mix={popover.shortcut()} />
      </button>
      <div mix={popover.content()}>
        <h2 mix={popover.title()}>Invite people</h2>
        <p mix={popover.description()}>
          They'll get an email with a link to join.
        </p>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Email</label>
            <input type="email" placeholder="wren@example.com" mix={email} />
          </field.Context>
        </div>
        <div data-slot="row">
          <button mix={popover.close()}>Cancel</button>
          <button data-variant="solid" mix={popover.close()}>
            Send Invite
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
