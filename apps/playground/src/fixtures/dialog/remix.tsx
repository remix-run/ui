import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "remix/component"
import { createAlertDialog, createConfirm } from "@ui-sdk/remix/alert-dialog"
import { createDialog, createDialogController } from "@ui-sdk/remix/dialog"
import {
  alertDialogFixture,
  alertDialogOptions,
  dialogContentOptions,
  dialogFixture,
  dialogOptions,
  dialogParts,
  nestedDialogOptions,
} from "tests/fixtures/dialog.ts"
import { exposeDialogFixture, recordOpenChange } from "./shared"

function Fixture(handle: Handle) {
  const alertOptions = alertDialogOptions()
  const nestedOptions = nestedDialogOptions()
  const options = dialogOptions()
  const controller = createDialogController()
  const confirm = createConfirm()
  const parts = dialogParts()

  handle.queueTask(() => {
    if (!handle.signal.aborted) {
      exposeDialogFixture(controller, confirm)
    }
  })

  let action = ""
  let triggerShown = true
  const contentOpts = dialogContentOptions()

  const dialog = createDialog(handle, {
    controller,
    ...options,
    onOpenChange(open, details) {
      recordOpenChange("dialog", open, details)
      if (!open && details.returnValue) {
        action = details.returnValue
        handle.update()
      }
    },
  })

  const nested = createDialog(handle, {
    defaultOpen: parts.nestedOpen,
    ...nestedOptions,
    onOpenChange(open, details) {
      recordOpenChange("nested", open, details)
    },
  })

  const alert = createAlertDialog(handle, {
    controller: confirm.controller,
    ...alertOptions,
  })

  return () => {
    const nestedContentPart = nested.content()
    const alertContent = alert.content()
    const dialogContent = dialog.content(contentOpts)
    const dialogBackdrop = dialog.backdrop()
    const alertBackdrop = alert.backdrop()
    return (
      <div class="fixture">
        <button>Before</button>
        {triggerShown && (
          <button mix={dialog.trigger()}>{dialogFixture.trigger}</button>
        )}
        {parts.backdrop && dialogBackdrop.present
          ? placePopup(
              options.container,
              <div class="dialog-backdrop" mix={dialogBackdrop} />
            )
          : null}
        {dialogContent.present
          ? (() => {
              const nestedBackdrop = nested.backdrop()
              const content = (
                <div class="dialog" mix={dialogContent}>
                  {parts.title && (
                    <h2 class="title" mix={dialog.title()}>
                      {dialogFixture.title}
                    </h2>
                  )}
                  <p class="description" mix={dialog.description()}>
                    {dialogFixture.description}
                  </p>
                  <label class="field">
                    {dialogFixture.field}
                    <input defaultValue={dialogFixture.defaultValue} />
                  </label>
                  {parts.long && <p class="long">{dialogFixture.long}</p>}
                  <div class="actions">
                    <button
                      mix={on("click", () => {
                        action = "save"
                        handle.update()
                      })}
                    >
                      {dialogFixture.action}
                    </button>
                    <button mix={dialog.close()}>{dialogFixture.close}</button>
                    {parts.removable && (
                      <button
                        mix={on("click", () => {
                          triggerShown = false
                          handle.update()
                        })}
                      >
                        {dialogFixture.remove}
                      </button>
                    )}
                  </div>
                  {parts.form && (
                    <form method="dialog">
                      <button value={dialogFixture.form.value}>
                        {dialogFixture.form.label}
                      </button>
                    </form>
                  )}
                  {parts.nested && (
                    <dialog.Context>
                      {parts.nestedTrigger && (
                        <button mix={nested.trigger()}>
                          {dialogFixture.nested.trigger}
                        </button>
                      )}
                      {parts.backdrop && nestedBackdrop.present
                        ? placePopup(
                            nestedOptions.container ?? options.container,
                            <div class="dialog-backdrop" mix={nestedBackdrop} />
                          )
                        : null}
                      {nestedContentPart.present
                        ? (() => {
                            const nestedContent = (
                              <div class="dialog" mix={nestedContentPart}>
                                <h2 class="title" mix={nested.title()}>
                                  {dialogFixture.nested.title}
                                </h2>
                                <button mix={nested.close()}>
                                  {dialogFixture.nested.close}
                                </button>
                              </div>
                            )
                            const nestedViewport = nested.viewport({
                              placed: false,
                            })
                            return placePopup(
                              nestedOptions.container ?? options.container,
                              nestedViewport.present ? (
                                <div key="viewport" mix={nestedViewport}>
                                  {nestedContent}
                                </div>
                              ) : (
                                nestedContent
                              )
                            )
                          })()
                        : null}
                    </dialog.Context>
                  )}
                </div>
              )
              const dialogViewport = dialog.viewport({ placed: false })
              return placePopup(
                options.container,
                dialogViewport.present ? (
                  <div key="viewport" mix={dialogViewport}>
                    {content}
                  </div>
                ) : (
                  content
                )
              )
            })()
          : null}

        <button mix={alert.trigger()}>{alertDialogFixture.trigger}</button>
        {parts.backdrop && alertBackdrop.present
          ? placePopup(
              alertOptions.container,
              <div class="dialog-backdrop" mix={alertBackdrop} />
            )
          : null}
        {alertContent.present
          ? placePopup(
              alertOptions.container,
              <div class="dialog" mix={alertContent}>
                <h2 class="title" mix={alert.title()}>
                  {alertDialogFixture.title}
                </h2>
                <p class="description" mix={alert.description()}>
                  {alertDialogFixture.description}
                </p>
                <div class="actions">
                  <button mix={alert.close()}>
                    {alertDialogFixture.cancel}
                  </button>
                  <button
                    mix={alert.close({
                      value: "confirm",
                      action: () => {
                        action = "delete"
                        handle.update()
                      },
                    })}
                  >
                    {alertDialogFixture.action}
                  </button>
                </div>
              </div>
            )
          : null}

        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <button
          mix={on("click", () => {
            controller.open()
          })}
        >
          Open with controller
        </button>
        {parts.shortcut && (
          <button
            mix={dialog.trigger({ shortcut: dialogFixture.shortcut.keys })}
          >
            {dialogFixture.shortcut.trigger} <kbd mix={dialog.shortcut()} />
          </button>
        )}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
