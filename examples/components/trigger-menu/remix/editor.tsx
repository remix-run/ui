import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTriggerMenu, textFieldAdapter } from "@ui-sdk/remix/trigger-menu"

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
  })

  return () => {
    const content = menu.content()
    return (
      <>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Notes</label>
            <textarea
              placeholder="Type @ to mention someone…"
              mix={menu.editor(textFieldAdapter)}
            />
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
