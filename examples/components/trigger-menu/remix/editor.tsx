import { ref, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTriggerMenu,
  textFieldAdapter,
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
    onChange: () => handle.update(),
  })
  const connect = ref((node: HTMLTextAreaElement) => {
    menu.instance.setOptions({
      id: menu.instance.id,
      triggers: [{ char: "@", items: people }],
      editor: textFieldAdapter(node),
    })
  })

  return () => (
    <>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Notes</label>
        <textarea
          placeholder="Type @ to mention someone…"
          mix={[field.mix.control(), connect]}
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
