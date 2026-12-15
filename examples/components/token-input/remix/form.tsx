import { on, type Handle } from "remix/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createField } from "@ui-sdk/remix/field"
import {
  createTokenInput,
  type TokenInputValue,
} from "@ui-sdk/remix/token-input"
import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

const draft: TokenInputValue = [
  "Explain ",
  { type: "file", value: "src/routes.ts", label: "routes.ts" },
  " in two sentences.",
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const form = handle.id
  let disabled = false
  let readOnly = false
  const field = createField(handle, { disabled })
  const input = createTokenInput(handle, {
    form,
    name: "prompt",
    required: true,
    defaultValue: draft,
    disabled,
    readOnly,
  })
  const disabledToggle = createCheckbox(handle, {
    onCheckedChange(next) {
      disabled = next === true
      handle.update()
    },
  })
  const readOnlyToggle = createCheckbox(handle, {
    onCheckedChange(next) {
      readOnly = next === true
      handle.update()
    },
  })

  return () => {
    field.setOptions({ disabled })
    input.setOptions({ disabled, readOnly })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <label data-slot="label">
            <button mix={disabledToggle}>
              <span mix={disabledToggle.indicator()}>
                <Icon icon={Check} />
              </span>
            </button>
            Disabled
          </label>
          <label data-slot="label">
            <button mix={readOnlyToggle}>
              <span mix={readOnlyToggle.indicator()}>
                <Icon icon={Check} />
              </span>
            </button>
            Read-only
          </label>
        </div>
        <div data-slot="stack">
          <div mix={field}>
            <field.Context>
              <label mix={field.label()}>Prompt</label>
              <div mix={input.editor()} />
              <input.FormInput />
            </field.Context>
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
}

export { Example }
