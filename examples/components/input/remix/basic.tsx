import { X } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createInputGroup, createInput } from "@ui-sdk/remix/input"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const log = useLog(handle)
  const field = createField(handle, { name: "website" })
  const inputGroup = createInputGroup(handle, {
    onChange: () => handle.update(),
  })
  const input = createInput(handle, {
    defaultValue: "hollisgrant.com",
    onValueChange: (value, details) =>
      log(`${value ? `“${value}”` : "Empty"} (${details.reason})`),
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Website</label>
      <div mix={inputGroup.mix.group()}>
        <span>https://</span>
        <input
          placeholder="example.com"
          mix={[field.mix.control(), input.mix.root()]}
        />
        {inputGroup.clear().present ? (
          <button aria-label="Clear website" mix={inputGroup.mix.clear()}>
            <Icon icon={X} />
          </button>
        ) : null}
      </div>
      <p mix={field.mix.description()}>Shown on your public profile.</p>
    </div>
  )
}

export { Example }
