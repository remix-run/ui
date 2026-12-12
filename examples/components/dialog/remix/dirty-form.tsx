import { on, ref, type Handle } from "@remix-run/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  let dirty = false
  let asking = false
  let post: HTMLTextAreaElement | undefined
  const field = createField(handle)
  const options = () => ({
    dismissible: !dirty,
    onOpenChange(open: boolean) {
      if (!open) {
        setDirty(false)
        asking = false
      }
    },
    onDismissAttempt() {
      asking = true
      handle.update()
    },
  })
  const dialog = createDialog(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  function setDirty(next: boolean) {
    if (dirty !== next) {
      dirty = next
      dialog.instance.setOptions({ ...options(), id: dialog.instance.id })
    }
  }

  return () => (
    <>
      <button mix={dialog.mix.trigger()}>Write a Post</button>
      {dialog.backdrop.present && <div mix={dialog.mix.backdrop()} />}
      {dialog.content.present && (
        <div mix={dialog.mix.content()}>
          <div data-slot="stack">
            <h2 mix={dialog.mix.title()}>New post</h2>
            <p mix={dialog.mix.description()}>
              Share an update with your team.
            </p>
          </div>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Post</label>
            <textarea
              placeholder="What's new?"
              mix={[
                field.mix.control(),
                ref((node) => {
                  post = node
                }),
                on("input", (event) =>
                  setDirty(event.currentTarget.value !== "")
                ),
              ]}
            />
          </div>
          {asking ? (
            <div data-slot="row" role="alert">
              Discard your changes?
              <div data-slot="row">
                <button
                  type="button"
                  mix={on("click", () => {
                    asking = false
                    post?.focus()
                    handle.update()
                  })}
                >
                  Keep Editing
                </button>
                <button
                  data-variant="solid"
                  type="button"
                  mix={on("click", () => {
                    dialog.api.setOpen(false)
                  })}
                >
                  Discard
                </button>
              </div>
            </div>
          ) : (
            <div data-slot="row">
              <button
                data-variant="solid"
                mix={dialog.mix.close({ value: "post" })}
              >
                Post
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export { Example }
