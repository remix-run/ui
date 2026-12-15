import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  createTriggerMenuController,
} from "@ui-sdk/remix/trigger-menu"
import { getLog } from "../../../shared/remix/log"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createTriggerMenuController()
  const field = createField(handle)
  const menu = createTriggerMenu(handle, {
    triggers: [{ char: "@", items: people }],
    controller,
  })
  return () => {
    const content = menu.content()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={[
              on("mousedown", (event) => {
                event.preventDefault()
              }),
              on("click", async () => {
                const closed = await controller.open({ trigger: "@" })
                log(`Closed (${closed.reason})`)
              }),
            ]}
          >
            Mention
          </button>
          <button
            type="button"
            mix={[
              on("mousedown", (event) => {
                event.preventDefault()
              }),
              on("click", () => {
                controller.insert(
                  new Date().toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                  })
                )
              }),
            ]}
          >
            Insert Date
          </button>
        </div>
        <>
          <div mix={field}>
            <field.Context>
              <label mix={field.label()}>Message</label>
              <textarea placeholder="Write a message…" mix={menu.input()} />
            </field.Context>
          </div>
          <div mix={content}>
            <div mix={menu.list()}>
              {content.state.items.map((item) => (
                <div
                  key={item.value}
                  mix={menu.item({
                    value: item.value,
                    label: item.label,
                  })}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </>
      </div>
    )
  }
}

export { Example }
