import { on, ref, type Handle } from "@remix-run/component"
import { createPopover } from "@ui-sdk/remix/popover"
import { createField } from "@ui-sdk/remix/field"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  let open = false
  let note = ""
  let asking = false
  let control: HTMLTextAreaElement | undefined
  const controlRef = ref((node: HTMLTextAreaElement) => {
    control = node
  })
  const options = () => ({
    open,
    dismissible: note === "",
    onOpenChange(next: boolean) {
      if (next) {
        open = true
        update()
      } else {
        close()
      }
    },
    onDismissAttempt(details: { reason: string }) {
      log(`Kept open (${details.reason})`)
      asking = true
      handle.update()
    },
  })
  const popover = createPopover(handle, {
    ...options(),
    onPresent: () => handle.update(),
  })
  function update() {
    popover.instance.setOptions({ ...options(), id: popover.instance.id })
  }
  function close() {
    open = false
    note = ""
    asking = false
    update()
  }

  return () => (
    <>
      <button mix={popover.mix.trigger()}>Add Note</button>
      {popover.content().present && (
        <div mix={popover.mix.content()}>
          <h2 mix={popover.mix.title()}>Add a note</h2>
          <p mix={popover.mix.description()}>Only your team can see it.</p>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Note</label>
            <textarea
              placeholder="Call the printer about the proofs."
              mix={[
                field.mix.control(),
                controlRef,
                on("input", (event) => {
                  note = event.currentTarget.value
                  update()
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
              <button mix={popover.mix.close()}>Cancel</button>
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

export { Example }
