import { on, type Handle } from "@remix-run/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createField } from "@ui-sdk/remix/field"
import {
  createTokenInput,
  type TokenInputValue,
} from "@ui-sdk/remix/token-input"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

const draft: TokenInputValue = [
  "Explain ",
  { type: "file", value: "src/routes.ts", label: "routes.ts" },
  " in two sentences.",
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const form = handle.id
  let disabled = false
  let readOnly = false
  const field = createField(handle)
  const options = { form, name: "prompt", required: true, defaultValue: draft }
  const input = createTokenInput(handle, options)
  const disabledToggle = createCheckbox(handle, {
    onCheckedChange(next) {
      disabled = next === true
      update()
    },
    onChange: () => handle.update(),
  })
  const readOnlyToggle = createCheckbox(handle, {
    onCheckedChange(next) {
      readOnly = next === true
      update()
    },
    onChange: () => handle.update(),
  })

  function update() {
    field.instance.setOptions({ id: field.instance.id, disabled })
    input.instance.setOptions({
      ...options,
      id: input.instance.id,
      disabled,
      readOnly,
    })
  }

  return () => (
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <button mix={disabledToggle.mix.root()}>
            {disabledToggle.indicator.present && (
              <span mix={disabledToggle.mix.indicator()}>
                <Icon icon={Check} />
              </span>
            )}
          </button>
          Disabled
        </label>
        <label data-slot="label">
          <button mix={readOnlyToggle.mix.root()}>
            {readOnlyToggle.indicator.present && (
              <span mix={readOnlyToggle.mix.indicator()}>
                <Icon icon={Check} />
              </span>
            )}
          </button>
          Read-only
        </label>
      </div>
      <div data-slot="stack">
        <div mix={field.mix.root()}>
          <label mix={field.mix.label()}>Prompt</label>
          <div mix={[field.mix.control(), input.mix.editor()]} />
          <textarea mix={input.mix.formInput()} />
        </div>
        <form
          id={form}
          data-slot="row"
          mix={on("submit", (event) => {
            event.preventDefault()
            log(
              `Submitted ${new FormData(event.currentTarget).get("prompt") ?? ""}`
            )
          })}
        >
          <button type="submit" data-variant="solid">
            Submit
          </button>
          <button type="reset">Reset</button>
        </form>
      </div>
    </div>
  )
}

export { Example }
