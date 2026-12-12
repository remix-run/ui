import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { createInputHistory, definePrimitive, isComposing } from "@ui-sdk/core"
import { useLog } from "../../shared/remix/log"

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

const createComposer = createPrimitiveFactory(composer)

function Example(handle: Handle) {
  const log = useLog(handle)
  let sent = earlier
  const options = () => ({
    history: sent,
    onSend(message: string) {
      sent = [...sent, message]
      input.instance.setOptions({ ...options(), id: input.instance.id })
      log(`Sent “${message}”`)
    },
  })
  const input = createComposer(handle, { ...options() })
  return () => (
    <textarea
      aria-label="Message"
      placeholder="Write a message…"
      mix={input.mix.root()}
    />
  )
}

export { Example }
