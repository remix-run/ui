import { Portal, ref, type Handle } from "@remix-run/component"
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
    onChange: () => handle.update(),
  })
  let anchor: HTMLDivElement | undefined
  const anchorRef = ref((node: HTMLDivElement) => {
    anchor = node
    handle.update()
  })
  const placement = () => ({
    side: "top" as const,
    align: "start" as const,
    sideOffset: 8,
    alignOffset: -5,
    collisionPadding: 16,
    anchor,
    keepMounted: true,
  })

  return () => (
    <>
      <div mix={[field.mix.root(), anchorRef]}>
        <label mix={field.mix.label()}>Comment</label>
        <textarea
          placeholder="Type @ to mention someone…"
          mix={[field.mix.control(), menu.mix.input()]}
        />
      </div>
      {anchor && menu.content(placement()).present && (
        <Portal container={anchor}>
          <div mix={menu.mix.content(placement())}>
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
        </Portal>
      )}
    </>
  )
}

export { Example }
