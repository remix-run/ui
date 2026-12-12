import { createRoot, on, type Handle } from "@remix-run/component"
import {
  createAlertDialog,
  createAlertDialogController,
  type AlertDialogController,
} from "@ui-sdk/remix/alert-dialog"
import {
  createDialog,
  createDialogController,
  type DialogOptions,
} from "@ui-sdk/remix/dialog"
import { formatShortcut } from "@ui-sdk/remix/shortcuts"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { flakyAction, type Variant } from "./variants"

function Advanced(handle: Handle) {
  const dialog = createDialog(handle, { onPresent: () => handle.update() })
  return () => (
    <>
      <button class={`${classes.trigger} mb-4`} mix={dialog.mix.trigger()}>
        Advanced
      </button>
      {dialog.backdrop.present && (
        <div class={classes.backdrop()} mix={dialog.mix.backdrop()} />
      )}
      {dialog.content.present && (
        <div class={classes.content()} mix={dialog.mix.content()}>
          <h2 class={classes.title} mix={dialog.mix.title()}>
            Advanced settings
          </h2>
          <button class={classes.button} mix={dialog.mix.close()}>
            Done
          </button>
        </div>
      )}
    </>
  )
}

function dialogBody(variant: Variant, onDirty: () => void) {
  switch (variant.body) {
    case "text":
      return null
    case "long":
      return Array.from({ length: 40 }, (_, index) => (
        <p key={index}>Line {index + 1}</p>
      ))
    case "dialog-form":
      return (
        <form method="dialog" class="mb-4 flex gap-2">
          <button class={classes.button} value="draft">
            Save draft
          </button>
          <button class={classes.button} value="publish">
            Publish
          </button>
        </form>
      )
    case "nested":
      return <Advanced />
    default:
      return (
        <label class="mb-4 flex flex-col gap-1">
          Name
          <input
            class={classes.input}
            defaultValue="Ada"
            mix={on("input", onDirty)}
          />
        </label>
      )
  }
}

function VariantDialog(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const controller = env.controller ?? createDialogController()
  const backdrop = variant.backdrop ?? "part"
  let open = false
  let dirty = false
  let syncing = false
  const options = () =>
    ({
      ...variant.options,
      controller,
      container: env.container,
      ...(variant.controlled && { open }),
      ...(variant.guard && { dismissible: !dirty }),
      onDismissAttempt(details) {
        env.log(`dismissAttempt (${details.reason})`)
        if (variant.guard && window.confirm("Discard changes?")) {
          void controller.close()
        }
      },
      onOpenChange(next, details) {
        if (!next) {
          dirty = false
        }
        open = next
        env.log(
          `openChange ${next} (${details.reason})${details.returnValue ? ` returnValue=${details.returnValue}` : ""}`
        )
        if (variant.controlled || variant.guard) {
          handle.update()
        }
      },
      onOpenChangeComplete(next) {
        env.log(`openChangeComplete ${next}`)
      },
    }) satisfies DialogOptions
  const onUpdate = () => {
    if (!syncing) {
      handle.update()
    }
  }
  const normal = !variant.alert
    ? createDialog(handle, { ...options(), onChange: onUpdate })
    : undefined
  const dialog =
    normal ??
    createAlertDialog(handle, {
      ...options(),
      controller:
        (env.controller as AlertDialogController | undefined) ??
        createAlertDialogController(),
      onChange: onUpdate,
    })
  const confirm = {
    id: "confirm",
    value: "confirm",
    action: variant.action ? flakyAction : undefined,
  }

  return () => {
    if (variant.controlled || variant.guard) {
      syncing = true
      try {
        normal?.instance.setOptions({ ...options(), id: normal.instance.id })
      } finally {
        syncing = false
      }
    }
    const close = dialog.close(confirm)
    const content = (
      <div
        class={classes.content(variant.animation, backdrop === "pseudo")}
        mix={dialog.mix.content(variant.content)}
      >
        {variant.titled !== false && (
          <h2 class={classes.title} mix={dialog.mix.title()}>
            {variant.title}
          </h2>
        )}
        <p class={classes.description} mix={dialog.mix.description()}>
          {variant.note ?? "A dialog."}
        </p>
        {!variant.alert &&
          dialogBody(variant, () => {
            dirty = true
            if (variant.guard) {
              handle.update()
            }
          })}
        <div class="flex justify-end gap-2">
          {!variant.alert && (
            <button
              class={classes.button}
              data-save=""
              mix={on("click", () => env.log("save"))}
            >
              Save
            </button>
          )}
          <button
            class={classes.button}
            mix={dialog.mix.close({ id: "cancel" })}
          >
            {variant.alert ? "Cancel" : "Close"}
          </button>
          {variant.alert && (
            <button class={classes.danger} mix={dialog.mix.close(confirm)}>
              {close.pending ? "Deleting…" : close.error ? "Retry" : "Delete"}
            </button>
          )}
        </div>
      </div>
    )
    return (
      <div class="flex items-center gap-3">
        <button
          class={classes.trigger}
          mix={dialog.mix.trigger({ shortcut: variant.shortcut })}
        >
          {variant.trigger ?? "Open"}
          {variant.shortcut && (
            <kbd class="text-xs text-neutral-500" mix={dialog.mix.shortcut()}>
              {formatShortcut(variant.shortcut)}
            </kbd>
          )}
        </button>
        {backdrop === "part" && dialog.backdrop.present && (
          <div
            class={classes.backdrop(variant.animation)}
            mix={dialog.mix.backdrop()}
          />
        )}
        {dialog.content(variant.content).present &&
          (normal?.viewport.present ? (
            <div mix={normal.mix.viewport()}>{content}</div>
          ) : (
            content
          ))}
        {variant.controlled && (
          <label class="flex items-center gap-1.5 text-xs text-neutral-600">
            <input
              type="checkbox"
              checked={open}
              mix={on("change", (event) => {
                open = event.currentTarget.checked
                handle.update()
              })}
            />
            open
          </label>
        )}
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(<VariantDialog variant={variant} env={env} />)
  })
}

export { mount }
