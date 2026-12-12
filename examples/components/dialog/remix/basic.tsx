import { X } from "lucide"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const dialog = createDialog(handle, { onChange: () => handle.update() })
  const field = createField(handle)
  const input = createInput(handle, {
    defaultValue: "https://example.com/project",
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={dialog.mix.trigger()}>Share</button>
      {dialog.backdrop().present ? <div mix={dialog.mix.backdrop()} /> : null}
      {dialog.content().present ? (
        <div mix={dialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>Share link</h2>
            <p mix={dialog.mix.description()}>
              Anyone who has this link will be able to view this.
            </p>
          </div>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Link</label>
            <input
              readOnly={true}
              mix={[field.mix.control(), input.mix.root()]}
            />
          </div>
          <div data-slot="row">
            <button data-variant="solid" mix={dialog.mix.close()}>
              Done
            </button>
          </div>
          <button aria-label="Close" mix={dialog.mix.close()}>
            <Icon icon={X} />
          </button>
        </div>
      ) : null}
    </>
  )
}

export { Example }
