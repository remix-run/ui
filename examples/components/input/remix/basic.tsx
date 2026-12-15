import { X } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createField } from "@ui-sdk/remix/field"
import { createInputGroup, createInput } from "@ui-sdk/remix/input"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const log = getLog(handle)
  const field = createField(handle, { name: "website" })
  const group = createInputGroup(handle)
  const input = createInput(handle, {
    defaultValue: "hollisgrant.com",
    onValueChange: (value, details) =>
      log(`${value ? `“${value}”` : "Empty"} (${details.reason})`),
  })
  return () => (
    <div mix={field}>
      <field.Context>
        <label mix={field.label()}>Website</label>
        <div mix={group.group()}>
          <span>https://</span>
          <input placeholder="example.com" mix={input} />
          <button aria-label="Clear website" mix={group.clear()}>
            <Icon icon={X} />
          </button>
        </div>
        <p mix={field.description()}>Shown on your public profile.</p>
      </field.Context>
    </div>
  )
}

export { Example }
