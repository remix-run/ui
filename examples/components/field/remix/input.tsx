import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"
import { type Handle } from "@remix-run/component"

function Example(handle: Handle) {
  const field = createField(handle)
  const input = createInput(handle, { onChange: () => handle.update() })
  return () => (
    <div data-slot="stack">
      <div mix={field.mix.root()}>
        <label mix={field.mix.label()}>Username</label>
        <input
          name="username"
          placeholder="hollis"
          autoComplete="username"
          mix={[field.mix.control(), input.mix.root()]}
        />
        <p mix={field.mix.description()}>
          Choose a unique username for your account.
        </p>
      </div>
    </div>
  )
}

export { Example }
