import {
  createRoot,
  on,
  ref,
  unsafeHTML,
  type Handle,
} from "@remix-run/component"
import { renderStaticHtml } from "@ui-sdk/core/renderer"
import { createTokenInput, fromText, toText } from "@ui-sdk/remix/token-input"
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

  const tokenOptions = () => ({
    ...options,
    name: f.name,
    form: otherForm ? "other" : undefined,
    defaultValue: controlled ? undefined : initial,
    value: controlled ? current : undefined,
    onValueChange: (next: typeof current, details: { reason: string }) => {
      current = next
      action = `${details.reason}:${toText(next)}`
      handle.update()
    },
    onSubmit: form
      ? undefined
      : (next: typeof current) => {
          submitted = toText(next)
          handle.update()
        },
  })

  const tokenRoots = new Map<
    string,
    { root: ReturnType<typeof createRoot>; token: unknown }
  >()
  const syncTokens = () => {
    const hosts = input.api.internal.hosts()
    const seen = new Set<string>()
    for (const { id, token, host } of hosts) {
      seen.add(id)
      const existing = tokenRoots.get(id)
      if (!existing) {
        const root = createRoot(host)
        tokenRoots.set(id, { root, token })
        root.render(
          <span class="token" mix={input.mix.token({ id, token: id })}>
            {token.label}
            <span mix={input.mix.tokenRemove({ id, token: id })}> ×</span>
          </span>
        )
      } else if (existing.token !== token) {
        existing.token = token
        existing.root.render(
          <span class="token" mix={input.mix.token({ id, token: id })}>
            {token.label}
            <span mix={input.mix.tokenRemove({ id, token: id })}> ×</span>
          </span>
        )
      }
    }
    for (const [id, entry] of tokenRoots) {
      if (!seen.has(id)) {
        entry.root.dispose()
        tokenRoots.delete(id)
      }
    }
  }

  const input = createTokenInput(handle, tokenOptions())
  input.api.internal.setCustom(true)
  const unsubTokens = input.instance.subscribe(syncTokens)

  handle.signal.addEventListener(
    "abort",
    () => {
      unsubTokens()
      for (const entry of tokenRoots.values()) {
        entry.root.dispose()
      }
      tokenRoots.clear()
    },
    { once: true }
  )

  const menu = createTriggerMenu(handle, {
    editor: input.api.editor,
    triggers,
    onSelect: (_selected, details) =>
      pending && details.trigger === "@" ? pendingSelect({ fail }) : undefined,
    onChange: () => handle.update(),
  })

  return () => {
    if (controlled) {
      input.instance.setOptions({ ...tokenOptions(), id: input.instance.id })
    }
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
            mix={[
              input.mix.editor({ placeholder: f.placeholder }),
              ref(() => {
                syncTokens()
              }),
            ]}
          />
          <textarea mix={input.mix.formInput()} />
          {menu.hint({ text: true }).present ? (
            <span class="hint" mix={menu.mix.hint({ text: true })} />
          ) : null}
          {menu.content.present ? (
            <div class="popup list-popup" mix={menu.mix.content()}>
              <div mix={menu.mix.list()}>
                {(menu.content.items as TriggerMenuDataItem[]).map((item) => (
                  <div
                    key={item.value}
                    class="item"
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
