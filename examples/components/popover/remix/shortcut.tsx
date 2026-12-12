import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { input } from "@ui-sdk/remix/input"

function Example(handle: Handle) {
  const popover = createPopover(handle, { onPresent: () => handle.update() })
  const field = createField(handle)

  return () => (
    <>
      <button mix={popover.mix.trigger({ shortcut: "mod+i" })}>
        Invite
        <kbd mix={popover.mix.shortcut()} />
      </button>
      {popover.content().present && (
        <div mix={popover.mix.content()}>
          <h2 mix={popover.mix.title()}>Invite people</h2>
          <p mix={popover.mix.description()}>
            They'll get an email with a link to join.
          </p>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Email</label>
            <input
              type="email"
              placeholder="wren@example.com"
              mix={[field.mix.control(), input()]}
            />
          </div>
          <div data-slot="row">
            <button mix={popover.mix.close()}>Cancel</button>
            <button data-variant="solid" mix={popover.mix.close()}>
              Send Invite
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
