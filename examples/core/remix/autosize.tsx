import { type Handle } from "@remix-run/component"
import { createPrimitiveFactory } from "@ui-sdk/remix/primitive"

import { definePrimitive } from "@ui-sdk/core"

const autosize = definePrimitive({
  name: "autosize",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      attrs: () => ({ rows: "1" }),
      bind: (el) => {
        const fit = () => {
          el.style.height = "auto"
          el.style.height = `${el.scrollHeight}px`
        }
        fit()
        el.addEventListener("input", fit)
        return () => el.removeEventListener("input", fit)
      },
    }),
  }),
})

const createAutosize = createPrimitiveFactory(autosize)

function Example(handle: Handle) {
  const message = createAutosize(handle)
  return () => (
    <textarea
      aria-label="Message"
      placeholder="Write a message. Press Enter for a new line."
      mix={message.mix.root()}
    />
  )
}

export { Example }
