import { createRoot, on, Portal, ref, type Handle } from "remix/component"
import {
  createAlertDialog,
  createAlertDialogController,
} from "@ui-sdk/remix/alert-dialog"
import { createDialog, createDialogController } from "@ui-sdk/remix/dialog"
import { createMenu } from "@ui-sdk/remix/menu"
import { createPopover } from "@ui-sdk/remix/popover"
import { shortcuts } from "@ui-sdk/remix/shortcuts"
import { dialogPatternsFixture as f } from "tests/fixtures/dialog.ts"
import { pendingAction, recordOpenChange, untilClosed } from "./shared"

const renameController = createDialogController()
const discardController = createAlertDialogController()

function Fixture(handle: Handle) {
  let action = ""
  let dirty = false
  let detailsOpen = false
  let fieldEl: HTMLInputElement | null = null

  const setAction = (next: string) => {
    action = next
    handle.update()
  }

  const stops = [
    shortcuts.register(f.pageShortcut, () => setAction("page shortcut")),
    shortcuts.register(f.slashShortcut, () => setAction("slash")),
    shortcuts.register(f.rename.save, () => setAction("saved"), {
      layer: () => fieldEl,
      allowInInput: true,
    }),
  ]
  handle.signal.addEventListener("abort", () => {
    for (const stop of stops) {
      stop()
    }
  })

  const fileMenu = createMenu(handle)

  const renameDialog = createDialog(handle, {
    controller: renameController,
    dismissible: !dirty,
    persistentElements: ["#chat"],
    onDismissAttempt: ({ reason }) => setAction(`attempt:${reason}`),
    onOpenChange: (open, details) => {
      recordOpenChange("rename", open, details)
      if (!open) {
        dirty = false
      }
    },
  })

  const removeDialog = createAlertDialog(handle, {
    onOpenChange: (open, details) => recordOpenChange("delete", open, details),
  })

  const sharePopover = createPopover(handle)
  const shareMenu = createMenu(handle)
  const shareDialog = createDialog(handle)

  const detailsMenu = createMenu(handle, {
    onAction: (value) => {
      if (value === "details") {
        detailsOpen = true
        handle.update()
      }
    },
  })

  const detailsDialog = createDialog(handle, {
    open: detailsOpen,
    onOpenChange: (open) => {
      detailsOpen = open
      handle.update()
    },
  })

  const draftMenu = createMenu(handle, {
    onOpenChange: (open, details) => recordOpenChange("draft", open, details),
  })

  const discardDialog = createAlertDialog(handle, {
    controller: discardController,
    onOpenChange: (open, details) => recordOpenChange("discard", open, details),
  })

  return () => {
    renameDialog.setOptions({ dismissible: !dirty })
    detailsDialog.setOptions({ open: detailsOpen })
    const fileMenuContent = fileMenu.content()
    const renameDialogContent = renameDialog.content()
    const removeDialogContent = removeDialog.content()
    const sharePopoverContent = sharePopover.content()
    const shareMenuContent = shareMenu.content()
    const shareDialogContent = shareDialog.content()
    const detailsMenuContent = detailsMenu.content()
    const detailsDialogContent = detailsDialog.content()
    const draftMenuContent = draftMenu.content()
    const discardDialogContent = discardDialog.content()
    const discardDialogBackdrop = discardDialog.backdrop()
    const removeDialogBackdrop = removeDialog.backdrop()
    const renameDialogBackdrop = renameDialog.backdrop()
    return (
      <div class="fixture">
        <button>Before</button>

        <button mix={fileMenu.trigger({ shortcut: f.menu.shortcut })}>
          {f.menu.trigger}
        </button>
        {fileMenuContent.present ? (
          <div class="menu" mix={fileMenuContent}>
            <div
              mix={fileMenu.item("rename", {
                onSelect: () => {
                  void renameController.open()
                },
              })}
            >
              {f.menu.rename}
            </div>
            <div mix={fileMenu.item("close")}>{f.menu.close}</div>
          </div>
        ) : null}

        <button mix={renameDialog.trigger({ shortcut: f.rename.shortcut })}>
          {f.rename.trigger}{" "}
          <kbd class="shortcut" mix={renameDialog.shortcut()} />
        </button>
        {renameDialogBackdrop.present ? (
          <div class="dialog-backdrop" mix={renameDialogBackdrop} />
        ) : null}
        {renameDialogContent.present ? (
          <div class="dialog" mix={renameDialogContent}>
            <h2 class="title" mix={renameDialog.title()}>
              {f.rename.title}
            </h2>
            <label class="field">
              {f.rename.field}
              <input
                defaultValue={f.rename.defaultValue}
                mix={[
                  ref((node: HTMLInputElement) => {
                    fieldEl = node
                  }),
                  on("input", () => {
                    dirty = true
                    handle.update()
                  }),
                ]}
              />
            </label>
            <button mix={renameDialog.close()}>{f.rename.cancel}</button>
          </div>
        ) : null}

        <button mix={removeDialog.trigger()}>{f.remove.trigger}</button>
        {removeDialogBackdrop.present ? (
          <div class="dialog-backdrop" mix={removeDialogBackdrop} />
        ) : null}
        {removeDialogContent.present ? (
          <div class="dialog" mix={removeDialogContent}>
            <h2 class="title" mix={removeDialog.title()}>
              {f.remove.title}
            </h2>
            <p class="description" mix={removeDialog.description()}>
              {f.remove.description}
            </p>
            <button mix={removeDialog.close()}>{f.remove.cancel}</button>
            <button
              mix={removeDialog.close({
                value: "confirm",
                action: pendingAction,
              })}
            >
              {f.remove.action}
            </button>
          </div>
        ) : null}

        <label>
          {f.search}
          <input />
        </label>
        <button id="chat" mix={on("click", () => setAction("chat"))}>
          {f.chat}
        </button>

        <button mix={sharePopover.trigger({ shortcut: f.share.shortcut })}>
          {f.share.trigger}
        </button>
        {sharePopoverContent.present ? (
          <Portal
            container={document.getElementById("popover-root") ?? undefined}
          >
            <div class="popover" mix={sharePopoverContent}>
              <h3 mix={sharePopover.title()}>{f.share.title}</h3>
              <button mix={shareMenu.trigger()}>{f.share.menu}</button>
              {shareMenuContent.present ? (
                <div class="menu" mix={shareMenuContent}>
                  <div mix={shareMenu.item("copy")}>{f.share.item}</div>
                </div>
              ) : null}
              <button mix={shareDialog.trigger()}>{f.share.dialog}</button>
              {shareDialogContent.present ? (
                <div class="dialog" mix={shareDialogContent}>
                  <h2 class="title" mix={shareDialog.title()}>
                    {f.share.dialogTitle}
                  </h2>
                  <button mix={shareDialog.close()}>{f.share.done}</button>
                </div>
              ) : null}
            </div>
          </Portal>
        ) : null}

        <button mix={detailsMenu.trigger()}>{f.details.menu}</button>
        {detailsMenuContent.present ? (
          <div class="menu" mix={detailsMenuContent}>
            <div mix={detailsMenu.item("details")}>{f.details.item}</div>
          </div>
        ) : null}

        {detailsDialogContent.present ? (
          <div class="dialog" mix={detailsDialogContent}>
            <h2 class="title" mix={detailsDialog.title()}>
              {f.details.title}
            </h2>
            <button mix={detailsDialog.close()}>{f.details.done}</button>
          </div>
        ) : null}

        <button mix={draftMenu.trigger()}>{f.discard.menu}</button>
        {draftMenuContent.present ? (
          <div class="menu" mix={draftMenuContent}>
            <div
              mix={draftMenu.item("discard", {
                onSelect: () => untilClosed(discardController.open()),
              })}
            >
              {f.discard.item}
            </div>
          </div>
        ) : null}

        {discardDialogBackdrop.present ? (
          <div class="dialog-backdrop" mix={discardDialogBackdrop} />
        ) : null}
        {discardDialogContent.present ? (
          <div class="dialog" mix={discardDialogContent}>
            <h2 class="title" mix={discardDialog.title()}>
              {f.discard.title}
            </h2>
            <button mix={discardDialog.close()}>{f.discard.cancel}</button>
            <button mix={discardDialog.close({ value: "confirm" })}>
              {f.discard.action}
            </button>
          </div>
        ) : null}

        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
