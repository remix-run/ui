import { createRoot, Portal, type Handle } from "@remix-run/component"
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
    onPresent: () => handle.update(),
    onOpenChange: (open, details) => recordOpenChange("dialog", open, details),
  })

  const nestedDialog = createDialog(handle, {
    onPresent: () => handle.update(),
    onOpenChange: (open, details) => recordOpenChange("nested", open, details),
  })

  return () => {
    const page = (
      <div class="dialog-page" mix={dialog.mix.content(contentOpts)}>
        <h2 class="title" mix={dialog.mix.title()}>
          {dialogViewportFixture.title}
        </h2>
        <p class="long">{dialogViewportFixture.long}</p>
        <button mix={nestedDialog.mix.trigger()}>{nested.trigger}</button>
        {nestedDialog.open ? (
          <div class="dialog" mix={nestedDialog.mix.content()}>
            <h2 class="title" mix={nestedDialog.mix.title()}>
              {nested.title}
            </h2>
            <button mix={nestedDialog.mix.close()}>{nested.close}</button>
          </div>
        ) : null}
        <button mix={dialog.mix.close()}>{dialogViewportFixture.close}</button>
      </div>
    )

    return (
      <div class="fixture">
        <button>Before</button>
        <button mix={dialog.mix.trigger()}>
          {dialogViewportFixture.trigger}
        </button>
        {dialog.backdrop(contentOpts).present ? (
          container ? (
            <Portal container={container}>
              <div class="dialog-backdrop" mix={dialog.mix.backdrop()} />
            </Portal>
          ) : (
            <div class="dialog-backdrop" mix={dialog.mix.backdrop()} />
          )
        ) : null}
        {dialog.viewport(viewportProps).present ? (
          container ? (
            <Portal container={container}>
              <div
                class="dialog-viewport"
                mix={dialog.mix.viewport(viewportProps)}
              >
                {wrapped ? <div class="dialog-center">{page}</div> : page}
              </div>
            </Portal>
          ) : (
            <div
              class="dialog-viewport"
              mix={dialog.mix.viewport(viewportProps)}
            >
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
