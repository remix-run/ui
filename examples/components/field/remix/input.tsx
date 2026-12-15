import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "remix/component"

function Example(handle: Handle) {
  const field = createField(handle, { name: "username" })
  const input = createInput(handle)
  return () => (
    <div data-slot="stack">
      <div mix={field}>
        <field.Context>
          <label mix={field.label()}>Username</label>
          <input placeholder="hollis" autoComplete="username" mix={input} />
          <p mix={field.description()}>
            Choose a unique username for your account.
          </p>
        </field.Context>
      </div>
    </div>
  )
}

export { Example }
