import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"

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
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Task</label>
        <input
          placeholder="Type @ to assign someone…"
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
  )
}

export { Example }
