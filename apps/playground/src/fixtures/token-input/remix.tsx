import {
  createRoot,
  on,
  Portal,
  unsafeHTML,
  type Handle,
} from "remix/component"
import { renderStaticHtml } from "@ui-sdk/core/renderer"
import {
  createTokenInput,
  fromText,
  toText,
  bindTokens,
} from "@ui-sdk/remix/token-input"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"
import {
  pendingSelect,
  tokenInputFixture as f,
  tokenInputOptions,
  tokenTriggers,
} from "tests/fixtures/token-input.ts"

function Fixture(handle: Handle) {
  const { value, pending, fail, form, otherForm, controlled, ...options } =
    tokenInputOptions()
  let action = ""
  let submitted = ""
  const triggers = tokenTriggers()
  const initial = fromText(value)
  let current = initial

  const input = createTokenInput(handle, {
    ...options,
    name: f.name,
    form: otherForm ? "other" : undefined,
    defaultValue: controlled ? undefined : initial,
    value: controlled ? current : undefined,
    onValueChange: (next, details) => {
      current = next
      action = `${details.reason}:${toText(next)}`
      handle.update()
    },
    onSubmit: form
      ? undefined
      : (next) => {
          submitted = toText(next)
          handle.update()
        },
  })
  const tokens = bindTokens(handle, input)

  const menu = createTriggerMenu(handle, {
    editor: input.api.editor,
    triggers,
    onSelect: (_selected, details) =>
      pending && details.trigger === "@" ? pendingSelect({ fail }) : undefined,
  })

  return () => {
    if (controlled) {
      input.setOptions({ value: current })
    }
    const menuContent = menu.content()
    const menuHint = menu.hint({ text: true })
    return (
      <div class="fixture">
        <button>Before</button>
        <form
          class="composer"
          aria-label={f.formLabel}
          mix={on("submit", (event) => {
            event.preventDefault()
            submitted = String(new FormData(event.currentTarget).get(f.name))
            handle.update()
          })}
        >
          <label class="label" id="prompt-label">
            {f.label}
          </label>
          <div
            aria-labelledby="prompt-label"
            class="editor"
            innerHTML={
              typeof document === "undefined"
                ? unsafeHTML(renderStaticHtml(initial))
                : undefined
            }
            mix={input.editor({ placeholder: f.placeholder })}
          />
          {tokens().map(({ id, host, token, parts }) => (
            <Portal key={id} container={host}>
              <span class="token" mix={parts.token}>
                {token.label}
                <span mix={parts.remove}> ×</span>
              </span>
            </Portal>
          ))}
          <textarea mix={input.formInput()} />
          {menuHint.present ? <span class="hint" mix={menuHint} /> : null}
          {menuContent.present ? (
            <div class="popup list-popup" mix={menuContent}>
              <div mix={menu.list()}>
                {(menuContent.state.items as TriggerMenuDataItem[]).map(
                  (item) => (
                    <div
                      key={item.value}
                      class="item"
                      mix={menu.item({
                        value: item.value,
                        label: item.label,
                        disabled: item.disabled,
                      })}
                    >
                      {item.label}
                    </div>
                  )
                )}
              </div>
            </div>
          ) : null}
          <button type="submit">{f.submit}</button>
        </form>
        {otherForm ? (
          <form
            id="other"
            aria-label="Other"
            mix={on("submit", (event) => {
              event.preventDefault()
              submitted = `other:${new FormData(event.currentTarget).get(f.name)}`
              handle.update()
            })}
          />
        ) : null}
        <textarea aria-label={f.scratch} />
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Submitted">
          {submitted}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
