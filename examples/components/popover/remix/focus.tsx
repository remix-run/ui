import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { input } from "@ui-sdk/remix/input"

function Example(handle: Handle) {
  const rename = createPopover(handle, { onPresent: () => handle.update() })
  const publish = createPopover(handle, { onPresent: () => handle.update() })
  const status = createPopover(handle, { onPresent: () => handle.update() })
  const field = createField(handle)
  const publishFocus = { initialFocus: "[data-autofocus]" }
  const statusFocus = { initialFocus: "none", finalFocus: "none" } as const
  return () => (
    <div data-slot="row">
      <button mix={rename.mix.trigger()}>Rename</button>
      {rename.content().present && (
        <div mix={rename.mix.content()}>
          <h2 mix={rename.mix.title()}>Rename file</h2>
          <p mix={rename.mix.description()}>Focus starts in the first field.</p>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Name</label>
            <input
              mix={[
                field.mix.control(),
                input({ defaultValue: "Q3 roadmap.pdf" }),
              ]}
            />
          </div>
          <div data-slot="row">
            <button mix={rename.mix.close()}>Cancel</button>
            <button data-variant="solid" mix={rename.mix.close()}>
              Save
            </button>
          </div>
        </div>
      )}
      <button mix={publish.mix.trigger()}>Publish</button>
      {publish.content(publishFocus).present && (
        <div mix={publish.mix.content(publishFocus)}>
          <h2 mix={publish.mix.title()}>Publish changes?</h2>
          <p mix={publish.mix.description()}>
            Focus starts on Publish, not Cancel.
          </p>
          <div data-slot="row">
            <button mix={publish.mix.close()}>Cancel</button>
            <button
              data-autofocus=""
              data-variant="solid"
              mix={publish.mix.close()}
            >
              Publish
            </button>
          </div>
        </div>
      )}
      <button mix={status.mix.trigger()}>Status</button>
      {status.content(statusFocus).present && (
        <div mix={status.mix.content(statusFocus)}>
          <h2 mix={status.mix.title()}>All systems normal</h2>
          <p mix={status.mix.description()}>Focus stays on the trigger.</p>
        </div>
      )}
    </div>
  )
}

export { Example }
