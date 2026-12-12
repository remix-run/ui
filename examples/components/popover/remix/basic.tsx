import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { input } from "@ui-sdk/remix/input"
import { createPopover } from "@ui-sdk/remix/popover"

function Example(handle: Handle) {
  const popover = createPopover(handle, { onPresent: () => handle.update() })
  const field = createField(handle)
  return () => (
    <>
      <button mix={popover.mix.trigger()}>Share</button>
      {popover.content.present && (
        <div mix={popover.mix.content()}>
          <h2 mix={popover.mix.title()}>Share this document</h2>
          <p mix={popover.mix.description()}>
            Anyone with the link can view it.
          </p>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Link</label>
            <input
              readOnly
              mix={[
                field.mix.control(),
                input({ defaultValue: "acme.app/d/q3-roadmap" }),
              ]}
            />
          </div>
          <div data-slot="row">
            <button mix={popover.mix.close()}>Cancel</button>
            <button data-variant="solid" mix={popover.mix.close()}>
              Copy Link
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
