import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { createChange, definePrimitive, type ChangeDetails } from "@ui-sdk/core"
import { useLog } from "../../shared/remix/log"

type ConfirmButtonOptions = {
  onConfirm?: () => void
  onArmedChange?: (
    armed: boolean,
    details: ChangeDetails<"press" | "timeout">
  ) => void
  timeout?: number
}

type ConfirmButtonState = { armed: boolean }

const confirmButton = definePrimitive({
  name: "confirm-button",
  options: {
    onConfirm: "callback",
    onArmedChange: "callback",
    timeout: "number",
  },
  state: (_options: ConfirmButtonOptions): ConfirmButtonState => ({
    armed: false,
  }),
  api: (context) => {
    const { store, options, onDestroy } = context
    const change = createChange(context)
    let timer: ReturnType<typeof setTimeout> | undefined
    onDestroy(() => clearTimeout(timer))
    return {
      press(event?: Event) {
        clearTimeout(timer)
        if (store.get().armed) {
          change("armed", false, { reason: "press", event })
          options().onConfirm?.()
        } else if (change("armed", true, { reason: "press", event })) {
          timer = setTimeout(
            () => change("armed", false, { reason: "timeout" }),
            options().timeout ?? 3000
          )
        }
      },
    }
  },
  slots: (slot) => ({
    root: slot<object, ConfirmButtonState>({
      state: (state) => ({ armed: state.armed }),
      attrs: (state) => ({
        type: "button",
        "data-armed": state.armed ? "" : undefined,
      }),
      press: ({ api }, event) => api.press(event),
    }),
  }),
})

const createConfirmButton = createPrimitiveFactory(confirmButton)

function Example(handle: Handle) {
  const log = useLog(handle)
  const confirm = createConfirmButton(handle, {
    onConfirm: () => log("Deleted"),
    onChange: () => handle.update(),
  })
  return () => (
    <button mix={confirm.mix.root()}>
      {confirm.state.armed ? "Press Again to Delete" : "Delete"}
    </button>
  )
}

export { Example, confirmButton, createConfirmButton }
