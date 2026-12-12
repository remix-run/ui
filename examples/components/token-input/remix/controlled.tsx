import type { Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTokenInput,
  toText,
  type Token,
  type TokenInputValue,
  type TokenInputValueChangeDetails,
} from "@ui-sdk/remix/token-input"
import { useLog } from "../../../shared/remix/log"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"

const files = [
  { value: "src/app.tsx", label: "app.tsx", keywords: ["src"] },
  { value: "src/routes.ts", label: "routes.ts", keywords: ["src"] },
  { value: "src/styles.css", label: "styles.css", keywords: ["src"] },
  { value: "README.md", label: "README.md" },
  { value: "package.json", label: "package.json" },
]

const draft: TokenInputValue = [
  "Explain ",
  { type: "file", value: "src/routes.ts", label: "routes.ts" },
  " in two sentences.",
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle)
  const options = {
    value: draft,
    onValueChange(
      next: TokenInputValue,
      details: TokenInputValueChangeDetails
    ) {
      input.instance.setOptions({
        ...options,
        id: input.instance.id,
        value: next,
      })
      const removed = details.removed.map((token) => token.label).join(", ")
      log(
        `${toText(next)} (${details.reason}${removed ? `, removed ${removed}` : ""})`
      )
    },
    history: { limit: 50, groupDelay: 1000 },
    getTokenDescription: (token: Token) =>
      token.type === "file" ? "attached file" : token.type,
  }
  const input = createTokenInput(handle, options)
  const menu = createTriggerMenu(handle, {
    editor: input.api.editor,
    triggers: [{ char: "@", type: "file", items: files }],
    onChange: () => handle.update(),
  })

  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Prompt</label>
      <div mix={[field.mix.control(), input.mix.editor()]} />
      {menu.content.present && (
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
    </div>
  )
}

export { Example }
