import type { Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { input } from "@ui-sdk/remix/input"

function Example(handle: Handle) {
  const popover = createPopover(handle, {
    presentation: "sheet",
    onPresent: () => handle.update(),
  })
  const field = createField(handle)

  return () => {
    const content = popover.content.present && (
      <div mix={popover.mix.content()}>
        <h2 mix={popover.mix.title()}>New reminder</h2>
        <p mix={popover.mix.description()}>
          We'll notify you at the time you pick.
        </p>
        <div mix={field.mix.root()}>
          <label mix={field.mix.label()}>Remind me to</label>
          <input
            mix={[
              field.mix.control(),
              input({ defaultValue: "Send the Q3 roadmap" }),
            ]}
          />
        </div>
        <div data-slot="row">
          <button mix={popover.mix.close()}>Cancel</button>
          <button data-variant="solid" mix={popover.mix.close()}>
            Save
          </button>
        </div>
      </div>
    )
    return (
      <>
        <button mix={popover.mix.trigger()}>Add Reminder</button>
        {content &&
          (popover.viewport.present ? (
            <div mix={popover.mix.viewport()}>{content}</div>
          ) : (
            content
          ))}
      </>
    )
  }
}

export { Example }
