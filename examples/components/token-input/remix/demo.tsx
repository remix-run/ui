import { createRoot, ref, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import { createTokenInput, type Token } from "@ui-sdk/remix/token-input"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"
import { X } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createTokenInput(handle)
  const menu = createTriggerMenu(handle, {
    editor: input.api.editor,
    triggers: [{ char: "@", type: "mention", items: people }],
    onChange: () => handle.update(),
  })
  const hosts = new Map<
    string,
    { root: ReturnType<typeof createRoot>; token: Token }
  >()
  input.api.internal.setCustom(true)

  function renderTokens() {
    const gone = new Set(hosts.keys())
    for (const { id, host, token } of input.api.internal.hosts()) {
      gone.delete(id)
      const previous = hosts.get(id)
      if (previous?.token !== token) {
        const root = previous?.root ?? createRoot(host)
        hosts.set(id, { root, token })
        root.render(
          <span mix={input.mix.token({ id, token: id })}>
            {token.label}
            <span mix={input.mix.tokenRemove({ id, token: id })}>
              <Icon icon={X} />
            </span>
          </span>
        )
      }
    }
    for (const id of gone) {
      hosts.get(id)?.root.dispose()
      hosts.delete(id)
    }
  }

  const unsubscribe = input.instance.subscribe(renderTokens)
  handle.signal.addEventListener(
    "abort",
    () => {
      unsubscribe()
      for (const { root } of hosts.values()) {
        root.dispose()
      }
      hosts.clear()
    },
    { once: true }
  )
  const renderAttachedTokens = ref(() => {
    renderTokens()
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Message</label>
      <div
        mix={[
          field.mix.control(),
          input.mix.editor({ placeholder: "Type @ to mention someone…" }),
          renderAttachedTokens,
        ]}
      />
      {menu.content.present && (
        <div mix={menu.mix.content()}>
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
    </div>
  )
}

export { Example }
