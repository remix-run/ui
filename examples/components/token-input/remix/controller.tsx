import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createTokenInput,
  createTokenInputController,
  type Token,
  type TokenInputValue,
} from "@ui-sdk/remix/token-input"

const draft: TokenInputValue = [
  "Compare ",
  { type: "file", value: "src/routes.ts", label: "routes.ts" },
  " with ",
]

const loadFile = () => new Promise<void>((resolve) => setTimeout(resolve, 800))

function Example(handle: Handle) {
  const prompt = createTokenInputController()
  const firstToken = () =>
    prompt
      .getValue()
      .find((segment): segment is Token => typeof segment !== "string")
  const field = createField(handle)
  const input = createTokenInput(handle, {
    controller: prompt,
    defaultValue: draft,
  })
  return () => (
    <div data-slot="stack">
      <div
        data-slot="controls"
        mix={on("mousedown", (event) => {
          event.preventDefault()
        })}
      >
        <button
          type="button"
          mix={on("click", () => {
            prompt.insert(
              { type: "file", value: "package.json", label: "package.json" },
              { at: "end", resolve: loadFile() }
            )
          })}
        >
          Attach File
        </button>
        <button
          type="button"
          mix={on("click", () => {
            const token = firstToken()
            if (token?.id) {
              prompt.updateToken(token.id, { label: token.value })
            }
          })}
        >
          Show Path
        </button>
        <button
          type="button"
          mix={on("click", () => {
            const token = firstToken()
            if (token?.id) {
              prompt.removeToken(token.id)
            }
          })}
        >
          Remove First
        </button>
        <button
          type="button"
          mix={on("click", () => {
            prompt.undo()
          })}
        >
          Undo
        </button>
        <button
          type="button"
          mix={on("click", () => {
            prompt.clear()
          })}
        >
          Clear
        </button>
      </div>
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Prompt</label>
          <div mix={input.editor()} />
        </field.Context>
      </div>
    </div>
  )
}

export { Example }
