import { on, type Handle } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createPasswordInput,
  createPasswordInputController,
} from "@ui-sdk/remix/password-input"
import { Eye, EyeOff } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createPasswordInputController()
  const field = createField(handle, { name: "new-password" })
  const password = createPasswordInput(handle, {
    name: "new-password",
    autoComplete: "new-password",
    controller,
  })

  return () => {
    const toggle = password.toggle()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            type="button"
            mix={on("click", () => {
              controller.setValue("plum-kettle-orbit-42")
              controller.setVisible(true)
            })}
          >
            Suggest
          </button>
          <button
            type="button"
            mix={on("click", () => {
              controller.toggleVisible()
            })}
          >
            Toggle
          </button>
          <button
            type="button"
            mix={on("click", () => {
              controller.clear()
            })}
          >
            Clear
          </button>
          <button
            type="button"
            mix={on("click", () => {
              log(
                `${controller.getValue().length} characters, ${controller.isVisible() ? "shown" : "hidden"}`
              )
            })}
          >
            Read
          </button>
          <button
            type="button"
            mix={on("click", () => {
              controller.focus()
            })}
          >
            Focus
          </button>
        </div>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>New password</label>
            <div mix={password}>
              <input mix={password.control()} />
              <button aria-label="Show password" mix={toggle}>
                <Icon icon={toggle.state.visible ? EyeOff : Eye} />
              </button>
            </div>
          </field.Context>
        </div>
      </div>
    )
  }
}

export { Example }
