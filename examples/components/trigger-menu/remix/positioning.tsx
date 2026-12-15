import { Portal, ref, type Handle } from "remix/component"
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
  })
  let container: HTMLDivElement | undefined
  const destination = ref((node: HTMLDivElement) => {
    container = node
    handle.update()
  })
  return () => {
    const content = menu.content({
      side: "top",
      align: "start",
      sideOffset: 8,
      alignOffset: -5,
      collisionPadding: 16,
      keepMounted: true,
    })
    return (
      <>
        <div mix={[field, destination, menu.anchor()]}>
          <field.Context>
            <label mix={field.label()}>Comment</label>
            <textarea
              placeholder="Type @ to mention someone…"
              mix={menu.input()}
            />
          </field.Context>
        </div>
        {container && content.present && (
          <Portal container={container}>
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
          </Portal>
        )}
      </>
    )
  }
}

export { Example }
