import { type Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"

import { createInputHistory, definePrimitive, isComposing } from "@ui-sdk/core"
import { getLog } from "../../shared/remix/log"

type ComposerOptions = {
  history?: string[]
  onSend?: (message: string) => void
}

const composer = definePrimitive({
  name: "composer",
  options: { history: "value", onSend: "callback" },
  state: (_options: ComposerOptions) => ({ value: "" }),
  api: ({ store, options }) => {
    const write = (value: string) => store.set({ value })
    return {
      write,
      history: createInputHistory({
        entries: () => options().history,
        read: () => store.get().value,
        write,
      }),
      send() {
        const message = store.get().value.trim()
        if (message) {
          options().onSend?.(message)
          write("")
        }
      },
    }
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => ({ value: state.value, rows: "3" }),
      on: {
        input: (event, { api }) =>
          api.write((event.target as HTMLTextAreaElement).value),
        keydown: (event, { api }) => {
          if (api.history.keydown(event)) {
            return
          }
          if (event.key !== "Enter" || event.shiftKey || isComposing(event)) {
            return
          }
          event.preventDefault()
          api.send()
        },
      },
    }),
  }),
})

const earlier = [
  "Can you review the launch post?",
  "Agenda for Thursday:\n1. Docs\n2. Launch video\n3. Changelog",
  "Ship it.",
]

const createComposer = bindPrimitive(composer)

function Example(handle: Handle) {
  const log = getLog(handle)
  let sent = earlier

  const input = createComposer(handle, {
    history: sent,
    onSend(message) {
      sent = [...sent, message]
      handle.update()
      log(`Sent “${message}”`)
    },
  })
  return () => {
    input.setOptions({ history: sent })
    return (
      <textarea
        aria-label="Message"
        placeholder="Write a message…"
        mix={input}
      />
    )
  }
}

export { Example }
