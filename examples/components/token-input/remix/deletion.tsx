import { Portal, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTokenInput,
  bindTokens,
  type TokenDeletion,
  type TokenInputValue,
} from "@ui-sdk/remix/token-input"
import { getLog } from "../../../shared/remix/log"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown, File } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const modes: { value: TokenDeletion; label: string }[] = [
  { value: "whole", label: "Whole" },
  { value: "select", label: "Select" },
  { value: "revert", label: "Revert" },
]

const files = [
  { value: "src/app.tsx", label: "app.tsx", keywords: ["src"] },
  { value: "src/routes.ts", label: "routes.ts", keywords: ["src"] },
  { value: "src/styles.css", label: "styles.css", keywords: ["src"] },
  { value: "README.md", label: "README.md" },
  { value: "package.json", label: "package.json" },
]

const draft: TokenInputValue = [
  "Explain ",
  {
    type: "file",
    value: "src/routes.ts",
    label: "routes.ts",
    data: { trigger: "@" },
  },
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
  const choice = createField(handle)
  let deletion: TokenDeletion = "whole"

  const field = createField(handle)
  const input = createTokenInput(handle, {
    defaultValue: draft,
    onValueChange(_value, details) {
      for (const token of details.removed) {
        log(`Removed ${token.label} (${deletion})`)
      }
    },
    tokenDeletion: deletion,
  })
  const select = createSelect<TokenDeletion>(handle, {
    items: modes,
    defaultValue: deletion,
    onValueChange(next) {
      if (next !== null) {
        deletion = next
        handle.update()
      }
    },
  })

  const tokens = bindTokens(handle, input)

  return () => {
    input.setOptions({ tokenDeletion: deletion })
    const value = select.value()
    return (
      <div data-slot="stack">
        <div data-slot="controls" mix={choice}>
          <choice.Context>
            <label mix={choice.label()}>Backspace</label>
            <button mix={select.trigger()}>
              <span mix={value}>{value.state.label}</span>
              <Icon icon={ChevronDown} />
            </button>
            <div mix={select.content()}>
              {modes.map((mode) => {
                const option = select.item(mode)
                return (
                  <div key={mode.value} mix={option}>
                    {mode.label}
                    <span mix={option.indicator()}>
                      <Icon icon={Check} />
                    </span>
                  </div>
                )
              })}
            </div>
          </choice.Context>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Prompt</label>
            <input.Context>
              <div mix={input.editor()}>
                {tokens().map(({ id, host, token, parts }) => (
                  <Portal key={id} container={host}>
                    <span mix={parts.token}>
                      <Icon icon={File} />
                      {token.label}
                    </span>
                  </Portal>
                ))}
              </div>
              <FileMenu />
            </input.Context>
          </field.Context>
        </div>
      </div>
    )
  }
}

export { Example }
