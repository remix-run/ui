import { behaviors, type Instance } from "./bindings"

// Controlled text primitives leave DOM value syncing to the adapter.
function syncControlledValue(element: HTMLElement, instance: Instance) {
  const control = element as HTMLInputElement | HTMLTextAreaElement
  let version = 0
  const sync = (restoreCaret = false) => {
    const value = behaviors.get(instance)?.applied.value
    if (typeof value !== "string" || control.value === value) {
      return
    }
    const previous = control.value
    const { selectionStart } = control
    control.value = value
    if (
      restoreCaret &&
      selectionStart !== null &&
      control.ownerDocument.activeElement === control
    ) {
      const caret = Math.max(
        0,
        selectionStart - (previous.length - value.length)
      )
      control.setSelectionRange(caret, caret)
    }
  }
  const onEdit = (event: Event) => {
    if ((event as InputEvent).isComposing) {
      return
    }
    const current = ++version
    // Runs after the owner's handle.update() flush so accepted edits stay put.
    queueMicrotask(() => {
      if (current === version && control.isConnected) {
        sync(true)
      }
    })
  }
  sync()
  const stop = instance.subscribe(() => sync())
  control.addEventListener("input", onEdit)
  control.addEventListener("compositionend", onEdit)
  return () => {
    version++
    stop()
    control.removeEventListener("input", onEdit)
    control.removeEventListener("compositionend", onEdit)
  }
}

export { syncControlledValue }
