import { on, ref, type Handle } from "remix/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle)
  let open = false
  let note = ""
  let asking = false
  let control: HTMLTextAreaElement | undefined
  const controlRef = ref((node: HTMLTextAreaElement) => {
    control = node
  })

  const popover = createPopover(handle, {
    open,
    dismissible: note === "",
    onOpenChange(next) {
      if (next) {
        open = true
        handle.update()
      } else {
        close()
      }
    },
    onDismissAttempt(details) {
      log(`Kept open (${details.reason})`)
      asking = true
      handle.update()
    },
  })
  function close() {
    open = false
    note = ""
    asking = false
    handle.update()
  }

  return () => {
    popover.setOptions({ open, dismissible: note === "" })
    const content = popover.content()
    return (
      <>
        <button mix={popover.trigger()}>Add Note</button>
        {content.present && (
          <div mix={content}>
            <h2 mix={popover.title()}>Add a note</h2>
            <p mix={popover.description()}>Only your team can see it.</p>
            <div mix={field}>
              <label mix={field.label()}>Note</label>
              <textarea
                placeholder="Call the printer about the proofs."
                mix={[
                  field.control(),
                  controlRef,
                  on("input", (event) => {
                    note = event.currentTarget.value
                    handle.update()
                  }),
                ]}
              />
            </div>
            {asking ? (
              <div data-slot="row" role="alert">
                Discard your note?
                <div data-slot="row">
                  <button
                    type="button"
                    data-size="sm"
                    mix={on("click", () => {
                      asking = false
                      control?.focus()
                      handle.update()
                    })}
                  >
                    Keep Editing
                  </button>
                  <button
                    type="button"
                    data-size="sm"
                    data-variant="solid"
                    mix={on("click", () => {
                      log("Discarded the note")
                      close()
                    })}
                  >
                    Discard
                  </button>
                </div>
              </div>
            ) : (
              <div data-slot="row">
                <button mix={popover.close()}>Cancel</button>
                <button
                  type="button"
                  data-variant="solid"
                  mix={on("click", () => {
                    log(note ? "Saved the note" : "Nothing to save")
                    close()
                  })}
                >
                  Save
                </button>
              </div>
            )}
          </div>
        )}
      </>
    )
  }
}

export { Example }
