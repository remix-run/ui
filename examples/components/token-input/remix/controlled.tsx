import type { Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTokenInput,
  toText,
  type TokenInputValue,
} from "@ui-sdk/remix/token-input"
import { getLog } from "../../../shared/remix/log"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"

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

function FileMenu(handle: Handle) {
  const menu = createTriggerMenu(handle, {
    triggers: [{ char: "@", type: "file", items: files }],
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
  const log = getLog(handle)
  const field = createField(handle)
  let value: TokenInputValue = draft

  const input = createTokenInput(handle, {
    value,
    onValueChange(next, details) {
      value = next
      handle.update()
      const removed = details.removed.map((token) => token.label).join(", ")
      log(
        `${toText(next)} (${details.reason}${removed ? `, removed ${removed}` : ""})`
      )
    },
    history: { limit: 50, groupDelay: 1000 },
    getTokenDescription: (token) =>
      token.type === "file" ? "attached file" : token.type,
  })

  return () => {
    input.setOptions({ value })
    return (
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Prompt</label>
          <input.Context>
            <div mix={input.editor()} />
            <FileMenu />
          </input.Context>
        </field.Context>
      </div>
    )
  }
}

export { Example }
