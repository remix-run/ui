import { on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  createTriggerMenuController,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"
import { useLog } from "../../../shared/remix/log"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const controller = createTriggerMenuController()
  const field = createField(handle)
  const menu = createTriggerMenu(handle, {
    triggers: [{ char: "@", items: people }],
    controller,
    onChange: () => handle.update(),
  })
  return () => (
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
        <div mix={field.mix.root()}>
          <label mix={field.mix.label()}>Message</label>
          <textarea
            placeholder="Write a message…"
            mix={[field.mix.control(), menu.mix.input()]}
          />
        </div>
        {menu.content().present && (
          <div mix={menu.mix.content()}>
            <div mix={menu.mix.list()}>
              {(menu.content.items as TriggerMenuDataItem[]).map((item) => (
                <div
                  key={item.value}
                  mix={menu.mix.item({
                    value: item.value,
                    label: item.label,
                    disabled: item.disabled,
                  })}
                >
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        )}
      </>
    </div>
  )
}

export { Example }
