import { createRoot, ref, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTokenInput,
  type Token,
  type TokenDeletion,
  type TokenInputValue,
  type TokenInputValueChangeDetails,
} from "@ui-sdk/remix/token-input"
import { useLog } from "../../../shared/remix/log"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"
import { createSelect } from "@ui-sdk/remix/select"
import { Check, ChevronDown, File } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const modes = [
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

function Example(handle: Handle) {
  const log = useLog(handle)
  const choice = createField(handle)
  let deletion: TokenDeletion = "whole"
  const options = {
    defaultValue: draft,
    onValueChange(
      _value: TokenInputValue,
      details: TokenInputValueChangeDetails
    ) {
      for (const token of details.removed) {
        log(`Removed ${token.label} (${deletion})`)
      }
    },
  }
  const field = createField(handle)
  const input = createTokenInput(handle, {
    ...options,
    tokenDeletion: deletion,
  })
  const select = createSelect(handle, {
    items: modes,
    defaultValue: deletion,
    onValueChange(next) {
      if (next) {
        deletion = next as TokenDeletion
        input.instance.setOptions({
          ...options,
          id: input.instance.id,
          tokenDeletion: deletion,
        })
      }
    },
    onChange: () => handle.update(),
  })
  const menu = createTriggerMenu(handle, {
    editor: input.api.editor,
    triggers: [{ char: "@", type: "file", items: files }],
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
            <Icon icon={File} />
            {token.label}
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
    <div data-slot="stack">
      <div data-slot="controls" mix={choice.mix.root()}>
        <label mix={choice.mix.label()}>Backspace</label>
        <button mix={[choice.mix.control(), select.mix.trigger()]}>
          <span mix={select.mix.value()}>{select.value.label}</span>
          <Icon icon={ChevronDown} />
        </button>
        {select.content.present && (
          <div mix={select.mix.content()}>
            {modes.map((mode) => (
              <div key={mode.value} mix={select.mix.item(mode)}>
                {mode.label}
                <span mix={select.mix.itemIndicator({ item: mode.value })}>
                  <Icon icon={Check} />
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Prompt</label>
        <div
          mix={[field.mix.control(), input.mix.editor(), renderAttachedTokens]}
        />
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
    </div>
  )
}

export { Example }
