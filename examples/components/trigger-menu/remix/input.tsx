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
    triggers: [{ char: "@", items: people }],
    autoHighlight: false,
    loop: false,
  })
  return () => {
    const content = menu.content()
    return (
      <>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Task</label>
            <input placeholder="Type @ to assign someone…" mix={menu.input()} />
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
    )
  }
}

export { Example }
