import { createRoot, Portal, type Handle } from "remix/component"
import { createDialog } from "@ui-sdk/remix/dialog"
import {
  dialogViewportContentOptions,
  dialogViewportFixture,
  dialogViewportOptions,
  dialogViewportWrapped,
} from "tests/fixtures/dialog-viewport.ts"
import { recordOpenChange } from "../dialog/shared"

const { nested } = dialogViewportFixture

function Fixture(handle: Handle) {
  const { container, ...dialogOpts } = dialogViewportOptions() as ReturnType<
    typeof dialogViewportOptions
  > & { container?: HTMLElement | null }
  const contentOpts = dialogViewportContentOptions()
  const viewportProps = { placed: true, ...contentOpts }
  const wrapped = dialogViewportWrapped()

  const dialog = createDialog(handle, {
    ...dialogOpts,
    onOpenChange: (open, details) => recordOpenChange("dialog", open, details),
  })

  const nestedDialog = createDialog(handle, {
    onOpenChange: (open, details) => recordOpenChange("nested", open, details),
  })

  return () => {
    const nestedDialogContent = nestedDialog.content()
    const page = (
      <div class="dialog-page" mix={dialog.content(contentOpts)}>
        <h2 class="title" mix={dialog.title()}>
          {dialogViewportFixture.title}
        </h2>
        <p class="long">{dialogViewportFixture.long}</p>
        <button mix={nestedDialog.trigger()}>{nested.trigger}</button>
        {nestedDialogContent.present ? (
          <div class="dialog" mix={nestedDialogContent}>
            <h2 class="title" mix={nestedDialog.title()}>
              {nested.title}
            </h2>
            <button mix={nestedDialog.close()}>{nested.close}</button>
          </div>
        ) : null}
        <button mix={dialog.close()}>{dialogViewportFixture.close}</button>
      </div>
    )

    const dialogViewport = dialog.viewport(viewportProps)
    const dialogBackdrop = dialog.backdrop()
    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={dialog.trigger()}>{dialogViewportFixture.trigger}</button>
        {dialogBackdrop.present ? (
          container ? (
            <Portal container={container}>
              <div class="dialog-backdrop" mix={dialogBackdrop} />
            </Portal>
          ) : (
            <div class="dialog-backdrop" mix={dialogBackdrop} />
          )
        ) : null}
        {dialogViewport.present ? (
          container ? (
            <Portal container={container}>
              <div class="dialog-viewport" mix={dialogViewport}>
                {wrapped ? <div class="dialog-center">{page}</div> : page}
              </div>
            </Portal>
          ) : (
            <div class="dialog-viewport" mix={dialogViewport}>
              {wrapped ? <div class="dialog-center">{page}</div> : page}
            </div>
          )
        ) : null}
        <button>After</button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
