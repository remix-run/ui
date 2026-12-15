import { on, Portal, type Handle } from "remix/component"
import {
  createTokenInput,
  bindTokens,
  createTokenInputController,
  toText,
  type Token,
  type TokenInputValue,
} from "@ui-sdk/remix/token-input"
import { createTriggerMenu } from "@ui-sdk/remix/trigger-menu"
import { ArrowUp, Check, Clock, Code, File, X } from "lucide"
import { Icon } from "../../../shared/remix/icon"

import { getLog } from "../../../shared/remix/log"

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

function PromptMenu(handle: Handle) {
  const menu = createTriggerMenu(handle, {
    triggers: [
      { char: "@", type: "file", items: files },
      { char: "/", boundary: "start", type: "skill", items: skills },
    ],
    onSelect: (_value, details) =>
      details.trigger === "@" ? loadFile() : undefined,
  })
  return () => {
    const hint = menu.hint()
    const content = menu.content()
    return (
      <>
        <div mix={hint}>{hint.state.hint}</div>
        <div mix={content}>
          <div mix={menu.empty()}>No matches</div>
          <div mix={menu.list()}>
            {content.state.items.map(({ value, label }) => (
              <div key={value} mix={menu.item({ value, label })}>
                {label}
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }
}

function Example(handle: Handle) {
  const log = getLog(handle)
  const prompt = createTokenInputController()
  const input = createTokenInput(handle, { controller: prompt, onSubmit: send })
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
  const tokens = bindTokens(handle, input)

  handle.signal.addEventListener("abort", () => clearTimeout(sendTimer), {
    once: true,
  })

  return () => (
    <input.Context>
      <div data-slot="card">
        <div
          aria-label="Prompt"
          mix={input.editor({ placeholder: "Ask anything. Type @ or /" })}
        >
          {tokens().map(({ id, host, token, parts }) => (
            <Portal key={id} container={host}>
              <span mix={parts.token}>
                <Icon icon={token.type === "skill" ? Code : File} />
                {token.type === "skill" ? `/${token.label}` : token.label}
                {token.data?.run === "running" && <Icon icon={Clock} />}
                {token.data?.run === "done" && <Icon icon={Check} />}
                <span mix={parts.remove}>
                  <Icon icon={X} />
                </span>
              </span>
            </Portal>
          ))}
        </div>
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
      <PromptMenu />
    </input.Context>
  )
}

export { Example }
