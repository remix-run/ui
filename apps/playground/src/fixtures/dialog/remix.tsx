import { popupParent } from "@ui-sdk/remix/overlays"
import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "@remix-run/component"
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
    onPresent: () => handle.update(),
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
    onPresent: () => handle.update(),
    onOpenChange(open, details) {
      recordOpenChange("nested", open, details)
    },
  })

  const alert = createAlertDialog(handle, {
    controller: confirm.controller,
    ...alertOptions,
    onPresent: () => handle.update(),
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      {triggerShown && (
        <button mix={dialog.mix.trigger()}>{dialogFixture.trigger}</button>
      )}
      {parts.backdrop && dialog.backdrop().present
        ? placePopup(
            options.container,
            <div class="dialog-backdrop" mix={dialog.mix.backdrop()} />
          )
        : null}
      {dialog.content(contentOpts).present
        ? (() => {
            const content = (
              <div class="dialog" mix={dialog.mix.content(contentOpts)}>
                {parts.title && (
                  <h2 class="title" mix={dialog.mix.title()}>
                    {dialogFixture.title}
                  </h2>
                )}
                <p class="description" mix={dialog.mix.description()}>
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
                  <button mix={dialog.mix.close()}>
                    {dialogFixture.close}
                  </button>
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
                  <>
                    {parts.nestedTrigger && (
                      <button mix={nested.mix.trigger()}>
                        {dialogFixture.nested.trigger}
                      </button>
                    )}
                    {parts.backdrop && nested.backdrop.present
                      ? placePopup(
                          nestedOptions.container ?? options.container,
                          <div
                            class="dialog-backdrop"
                            mix={nested.mix.backdrop()}
                          />
                        )
                      : null}
                    {nested.open
                      ? (() => {
                          const nestedContent = (
                            <div
                              class="dialog"
                              mix={[popupParent(dialog), nested.mix.content()]}
                            >
                              <h2 class="title" mix={nested.mix.title()}>
                                {dialogFixture.nested.title}
                              </h2>
                              <button mix={nested.mix.close()}>
                                {dialogFixture.nested.close}
                              </button>
                            </div>
                          )
                          return placePopup(
                            nestedOptions.container ?? options.container,
                            nested.viewport.present ? (
                              <div key="viewport" mix={nested.mix.viewport()}>
                                {nestedContent}
                              </div>
                            ) : (
                              nestedContent
                            )
                          )
                        })()
                      : null}
                  </>
                )}
              </div>
            )
            return placePopup(
              options.container,
              dialog.viewport.present ? (
                <div key="viewport" mix={dialog.mix.viewport()}>
                  {content}
                </div>
              ) : (
                content
              )
            )
          })()
        : null}

      <button mix={alert.mix.trigger()}>{alertDialogFixture.trigger}</button>
      {parts.backdrop && alert.backdrop.present
        ? placePopup(
            alertOptions.container,
            <div class="dialog-backdrop" mix={alert.mix.backdrop()} />
          )
        : null}
      {alert.open
        ? placePopup(
            alertOptions.container,
            <div class="dialog" mix={alert.mix.content()}>
              <h2 class="title" mix={alert.mix.title()}>
                {alertDialogFixture.title}
              </h2>
              <p class="description" mix={alert.mix.description()}>
                {alertDialogFixture.description}
              </p>
              <div class="actions">
                <button mix={alert.mix.close()}>
                  {alertDialogFixture.cancel}
                </button>
                <button
                  mix={alert.mix.close({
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
          mix={dialog.mix.trigger({ shortcut: dialogFixture.shortcut.keys })}
        >
          {dialogFixture.shortcut.trigger} <kbd mix={dialog.mix.shortcut()} />
        </button>
      )}
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
