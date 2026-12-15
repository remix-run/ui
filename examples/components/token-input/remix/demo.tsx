import { Portal, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import { createTokenInput, bindTokens } from "@ui-sdk/remix/token-input"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"
import { X } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

function MentionMenu(handle: Handle) {
  const menu = createTriggerMenu(handle, {
    triggers: [{ char: "@", type: "mention", items: people }],
  })
  return () => {
    const content = menu.content()
    return (
      <div mix={content}>
        <div mix={menu.list()}>
          {content.state.items.map(({ value, label }) => (
            <div key={value} mix={menu.item({ value, label })}>
              {label}
            </div>
          ))}
        </div>
      </div>
    )
  }
}

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createTokenInput(handle)
  const tokens = bindTokens(handle, input)

  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Message</label>
        <input.Context>
          <div
            mix={input.editor({ placeholder: "Type @ to mention someone…" })}
          >
            {tokens().map(({ id, host, token, parts }) => (
              <Portal key={id} container={host}>
                <span mix={parts.token}>
                  {token.label}
                  <span mix={parts.remove}>
                    <Icon icon={X} />
                  </span>
                </span>
              </Portal>
            ))}
          </div>
          <MentionMenu />
        </input.Context>
      </field.Context>
    </div>
  )
}

export { Example }
