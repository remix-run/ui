import type { Handle } from "remix/component"
import { createDrawer } from "@ui-sdk/remix/drawer"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { createTextarea } from "@ui-sdk/remix/textarea"

const messages = [
  { from: "Inès", text: "The proofs are back from the printer." },
  { from: "Kofi", text: "Lunch on Thursday?" },
  { from: "Wren", text: "Pushed the fix for the release build." },
  { from: "Tomasz", text: "Can you review the launch checklist?" },
]

function Example(handle: Handle) {
  const drawer = createDrawer(handle)
  const recipient = createField(handle)
  const message = createField(handle)
  const input = createInput(handle, { defaultValue: "Design team" })
  const textarea = createTextarea(handle)

  return () => (
    <>
      <div>
        <div
          mix={drawer.outlet({
            keyframes: { scale: [1, 0.94], borderRadius: ["0px", "24px"] },
          })}
        >
          <div data-slot="row">
            <span>Inbox</span>
            <button mix={drawer.trigger()} data-variant="solid">
              Compose
            </button>
          </div>
          <ul data-slot="list">
            {messages.map((message) => (
              <li key={message.from}>
                <div>{message.from}</div>
                <div data-slot="hint">{message.text}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div mix={drawer.backdrop()} />
      <div mix={drawer.content()}>
        <div data-slot="grip" aria-hidden />
        <div data-slot="stack">
          <h2 mix={drawer.title()}>New message</h2>
          <p mix={drawer.description()}>Write a quick note to the team.</p>
        </div>
        <div mix={recipient}>
          <recipient.Context>
            <label mix={recipient.label()}>To</label>
            <input mix={input} />
          </recipient.Context>
        </div>
        <div mix={message}>
          <message.Context>
            <label mix={message.label()}>Message</label>
            <textarea placeholder="What's new?" mix={textarea} />
          </message.Context>
        </div>
        <div data-slot="stack">
          <button data-variant="solid" mix={drawer.close({ value: "send" })}>
            Send
          </button>
        </div>
      </div>
    </>
  )
}

export { Example }
