import { createRoot, on, Portal, ref, type Handle } from "@remix-run/component"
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
  let syncing = false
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

  const fileMenu = createMenu(handle, {
    onPresent: () => handle.update(),
  })

  const renameOptions = () => ({
    controller: renameController,
    dismissible: !dirty,
    persistentElements: ["#chat"],
    onPresent: () => handle.update(),
    onDismissAttempt: ({ reason }: { reason: string }) =>
      setAction(`attempt:${reason}`),
    onOpenChange: (
      open: boolean,
      details: Parameters<typeof recordOpenChange>[2]
    ) => {
      recordOpenChange("rename", open, details)
      if (!open) {
        dirty = false
        syncing = true
        try {
          renameDialog.instance.setOptions({
            ...renameOptions(),
            id: renameDialog.instance.id,
          })
        } finally {
          syncing = false
        }
        handle.update()
      }
    },
  })

  const renameDialog = createDialog(handle, renameOptions())

  const removeDialog = createAlertDialog(handle, {
    onPresent: () => handle.update(),
    onOpenChange: (open, details) => recordOpenChange("delete", open, details),
  })

  const sharePopover = createPopover(handle, {
    onPresent: () => handle.update(),
  })
  const shareMenu = createMenu(handle, {
    onPresent: () => handle.update(),
  })
  const shareDialog = createDialog(handle, {
    onPresent: () => handle.update(),
  })

  const detailsMenu = createMenu(handle, {
    onPresent: () => handle.update(),
    onAction: (value) => {
      if (value === "details") {
        detailsOpen = true
        handle.update()
      }
    },
  })

  const detailsDialog = createDialog(handle, {
    open: detailsOpen,
    onPresent: () => {
      if (!syncing) {
        handle.update()
      }
    },
    onOpenChange: (open) => {
      detailsOpen = open
      handle.update()
    },
  })

  const draftMenu = createMenu(handle, {
    onPresent: () => handle.update(),
    onOpenChange: (open, details) => recordOpenChange("draft", open, details),
  })

  const discardDialog = createAlertDialog(handle, {
    controller: discardController,
    onPresent: () => handle.update(),
    onOpenChange: (open, details) => recordOpenChange("discard", open, details),
  })

  let lastDirty = dirty
  let lastDetailsOpen = detailsOpen

  return () => {
    if (lastDirty !== dirty) {
      lastDirty = dirty
      syncing = true
      try {
        renameDialog.instance.setOptions({
          ...renameOptions(),
          id: renameDialog.instance.id,
        })
      } finally {
        syncing = false
      }
    }
    if (lastDetailsOpen !== detailsOpen) {
      lastDetailsOpen = detailsOpen
      syncing = true
      try {
        detailsDialog.instance.setOptions({
          id: detailsDialog.instance.id,
          open: detailsOpen,
          onOpenChange: (open) => {
            detailsOpen = open
            handle.update()
          },
        })
      } finally {
        syncing = false
      }
    }

    return (
      <div class="fixture">
        <button>Before</button>

        <button mix={fileMenu.mix.trigger({ shortcut: f.menu.shortcut })}>
          {f.menu.trigger}
        </button>
        {fileMenu.open ? (
          <div class="menu" mix={fileMenu.mix.content()}>
            <div
              mix={fileMenu.mix.item("rename", {
                onSelect: () => {
                  void renameController.open()
                },
              })}
            >
              {f.menu.rename}
            </div>
            <div mix={fileMenu.mix.item("close")}>{f.menu.close}</div>
          </div>
        ) : null}

        <button mix={renameDialog.mix.trigger({ shortcut: f.rename.shortcut })}>
          {f.rename.trigger}{" "}
          <kbd class="shortcut" mix={renameDialog.mix.shortcut()} />
        </button>
        {renameDialog.backdrop.present ? (
          <div class="dialog-backdrop" mix={renameDialog.mix.backdrop()} />
        ) : null}
        {renameDialog.open ? (
          <div class="dialog" mix={renameDialog.mix.content()}>
            <h2 class="title" mix={renameDialog.mix.title()}>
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
            <button mix={renameDialog.mix.close()}>{f.rename.cancel}</button>
          </div>
        ) : null}

        <button mix={removeDialog.mix.trigger()}>{f.remove.trigger}</button>
        {removeDialog.backdrop.present ? (
          <div class="dialog-backdrop" mix={removeDialog.mix.backdrop()} />
        ) : null}
        {removeDialog.open ? (
          <div class="dialog" mix={removeDialog.mix.content()}>
            <h2 class="title" mix={removeDialog.mix.title()}>
              {f.remove.title}
            </h2>
            <p class="description" mix={removeDialog.mix.description()}>
              {f.remove.description}
            </p>
            <button mix={removeDialog.mix.close()}>{f.remove.cancel}</button>
            <button
              mix={removeDialog.mix.close({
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

        <button mix={sharePopover.mix.trigger({ shortcut: f.share.shortcut })}>
          {f.share.trigger}
        </button>
        {sharePopover.open ? (
          <Portal
            container={document.getElementById("popover-root") ?? undefined}
          >
            <div class="popover" mix={sharePopover.mix.content()}>
              <h3 mix={sharePopover.mix.title()}>{f.share.title}</h3>
              <button mix={shareMenu.mix.trigger()}>{f.share.menu}</button>
              {shareMenu.open ? (
                <div class="menu" mix={shareMenu.mix.content()}>
                  <div mix={shareMenu.mix.item("copy")}>{f.share.item}</div>
                </div>
              ) : null}
              <button mix={shareDialog.mix.trigger()}>{f.share.dialog}</button>
              {shareDialog.open ? (
                <div class="dialog" mix={shareDialog.mix.content()}>
                  <h2 class="title" mix={shareDialog.mix.title()}>
                    {f.share.dialogTitle}
                  </h2>
                  <button mix={shareDialog.mix.close()}>{f.share.done}</button>
                </div>
              ) : null}
            </div>
          </Portal>
        ) : null}

        <button mix={detailsMenu.mix.trigger()}>{f.details.menu}</button>
        {detailsMenu.open ? (
          <div class="menu" mix={detailsMenu.mix.content()}>
            <div mix={detailsMenu.mix.item("details")}>{f.details.item}</div>
          </div>
        ) : null}

        {detailsDialog.open ? (
          <div class="dialog" mix={detailsDialog.mix.content()}>
            <h2 class="title" mix={detailsDialog.mix.title()}>
              {f.details.title}
            </h2>
            <button mix={detailsDialog.mix.close()}>{f.details.done}</button>
          </div>
        ) : null}

        <button mix={draftMenu.mix.trigger()}>{f.discard.menu}</button>
        {draftMenu.open ? (
          <div class="menu" mix={draftMenu.mix.content()}>
            <div
              mix={draftMenu.mix.item("discard", {
                onSelect: () => untilClosed(discardController.open()),
              })}
            >
              {f.discard.item}
            </div>
          </div>
        ) : null}

        {discardDialog.backdrop.present ? (
          <div class="dialog-backdrop" mix={discardDialog.mix.backdrop()} />
        ) : null}
        {discardDialog.open ? (
          <div class="dialog" mix={discardDialog.mix.content()}>
            <h2 class="title" mix={discardDialog.mix.title()}>
              {f.discard.title}
            </h2>
            <button mix={discardDialog.mix.close()}>{f.discard.cancel}</button>
            <button mix={discardDialog.mix.close({ value: "confirm" })}>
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
