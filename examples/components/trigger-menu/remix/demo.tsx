import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const menu = createTriggerMenu(handle, {
    triggers: [{ char: "@", type: "mention", items: people }],
  })
  return () => {
    const content = menu.content()
    return (
      <>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Message</label>
            <textarea
              placeholder="Type @ to mention someone…"
              mix={menu.input()}
            />
          </field.Context>
        </div>
        <div data-slot="visually-hidden">
          <div mix={menu.status()} />
        </div>
        <div mix={content}>
          <div mix={menu.empty()}>No one found</div>
          <div mix={menu.list()}>
            {content.state.items.map(({ value, label }) => (
              <div key={value} mix={menu.item({ value, label })}>
                {label}
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }
}

export { Example }
