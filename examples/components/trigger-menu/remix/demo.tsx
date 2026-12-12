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
    triggers: [{ char: "@", type: "mention", items: people }],
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Message</label>
        <textarea
          placeholder="Type @ to mention someone…"
          mix={[field.mix.control(), menu.mix.input()]}
        />
      </div>
      <div data-slot="visually-hidden">
        <div mix={menu.mix.status()} />
      </div>
      {menu.content.present && (
        <div mix={menu.mix.content()}>
          {menu.empty.present && <div mix={menu.mix.empty()}>No one found</div>}
          <div mix={menu.mix.list()}>
            {(menu.content.items as TriggerMenuDataItem[]).map(
              ({ value, label }) => (
                <div key={value} mix={menu.mix.item({ value, label })}>
                  {label}
                </div>
              )
            )}
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
