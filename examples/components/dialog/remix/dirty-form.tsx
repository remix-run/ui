import { on, ref, type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import { createField } from "@ui-sdk/remix/field"

function Example(handle: Handle) {
  let dirty = false
  let asking = false
  let post: HTMLTextAreaElement | undefined
  const field = createField(handle)

  const dialog = createDialog(handle, {
    dismissible: !dirty,
    onOpenChange(open) {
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

  function setDirty(next: boolean) {
    if (dirty !== next) {
      dirty = next
      handle.update()
    }
  }

  return () => {
    dialog.setOptions({ dismissible: !dirty })
    const content = dialog.content()
    return (
      <>
        <button mix={dialog.trigger()}>Write a Post</button>
        <div mix={dialog.backdrop()} />
        {content.present && (
          <div mix={content}>
            <div data-slot="stack">
              <h2 mix={dialog.title()}>New post</h2>
              <p mix={dialog.description()}>Share an update with your team.</p>
            </div>
            <div mix={field}>
              <label mix={field.label()}>Post</label>
              <textarea
                placeholder="What's new?"
                mix={[
                  field.control(),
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
                  mix={dialog.close({ value: "post" })}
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
}

export { Example }
