import { createRoot, on, ref, type Handle } from "@remix-run/component"
import {
  createTokenInput,
  createTokenInputController,
  toText,
  type Token,
  type TokenInputValue,
} from "@ui-sdk/remix/token-input"
import {
  createTriggerMenu,
  type TriggerMenuDataItem,
} from "@ui-sdk/remix/trigger-menu"
import { ArrowUp, Check, Clock, Code, File, X } from "lucide"
import { Icon } from "../../../shared/remix/icon"

import { useLog } from "../../../shared/remix/log"

const files = [
  { value: "src/app.tsx", label: "app.tsx", keywords: ["src"] },
  { value: "src/routes.ts", label: "routes.ts", keywords: ["src"] },
  { value: "src/styles.css", label: "styles.css", keywords: ["src"] },
  { value: "README.md", label: "README.md" },
  { value: "package.json", label: "package.json" },
]

const skills = [
  {
    value: "search",
    label: "search",
    arguments: [{ name: "query", hint: "<query>", required: true }],
  },
  { value: "review", label: "review" },
  { value: "summarize", label: "summarize" },
]

const loadFile = () => new Promise<void>((resolve) => setTimeout(resolve, 800))

function Example(handle: Handle) {
  const log = useLog(handle)
  const prompt = createTokenInputController()
  const input = createTokenInput(handle, { controller: prompt, onSubmit: send })
  const menu = createTriggerMenu(handle, {
    editor: input.api.editor,
    triggers: [
      { char: "@", type: "file", items: files },
      { char: "/", boundary: "start", type: "skill", items: skills },
    ],
    onSelect: (_value, details) =>
      details.trigger === "@" ? loadFile() : undefined,
    onChange: () => handle.update(),
  })
  let running = false
  let sendTimer: ReturnType<typeof setTimeout> | undefined

  function send(value: TokenInputValue) {
    if (running || !prompt.getLabel().trim()) {
      return
    }
    running = true
    const skillTokens = value.filter(
      (segment): segment is Token =>
        typeof segment !== "string" && segment.type === "skill"
    )
    for (const skill of skillTokens) {
      if (skill.id) {
        prompt.updateToken(skill.id, {
          data: { ...skill.data, run: "running" },
        })
      }
    }
    handle.update()
    sendTimer = setTimeout(() => {
      for (const skill of skillTokens) {
        if (skill.id) {
          prompt.updateToken(skill.id, { data: { ...skill.data, run: "done" } })
        }
      }
      log(`Sent ${toText(prompt.getValue())}`)
      prompt.clear()
      running = false
      handle.update()
    }, 1500)
  }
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
            <Icon icon={token.type === "skill" ? Code : File} />
            {token.type === "skill" ? `/${token.label}` : token.label}
            {token.data?.run === "running" && <Icon icon={Clock} />}
            {token.data?.run === "done" && <Icon icon={Check} />}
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
      clearTimeout(sendTimer)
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
    <>
      <div data-slot="card">
        <div
          aria-label="Prompt"
          mix={[
            input.mix.editor({ placeholder: "Ask anything. Type @ or /" }),
            renderAttachedTokens,
          ]}
        />
        <div data-slot="row">
          <button
            type="button"
            data-size="sm"
            mix={[
              on("mousedown", (event) => {
                event.preventDefault()
              }),
              on("click", () => {
                prompt.insert(
                  { type: "file", value: "README.md", label: "README.md" },
                  { resolve: loadFile() }
                )
              }),
            ]}
          >
            Attach README
          </button>
          <button
            type="button"
            data-variant="solid"
            data-size="sm"
            data-shape="round"
            mix={on("click", () => send(prompt.getValue()))}
            aria-label={running ? "Running" : "Send"}
            disabled={running}
          >
            <Icon icon={running ? Clock : ArrowUp} />
          </button>
        </div>
      </div>
      {menu.hint.present && <div mix={menu.mix.hint()}>{menu.hint.hint}</div>}
      {menu.content.present && (
        <div mix={menu.mix.content()}>
          {menu.empty.present && <div mix={menu.mix.empty()}>No matches</div>}
          <div mix={menu.mix.list()}>
            {(menu.content.items as TriggerMenuDataItem[]).map(
              ({ value, label, disabled }) => (
                <div
                  key={value}
                  mix={menu.mix.item({ value, label, disabled })}
                >
                  {label}
                </div>
              )
            )}
          </div>
        </div>
      )}
    </>
  )
}

export { Example }
