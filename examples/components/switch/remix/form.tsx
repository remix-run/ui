import { on, type Handle } from "@remix-run/component"
import { createFieldSet } from "@ui-sdk/remix/field"
import { createSwitch, type SwitchOptions } from "@ui-sdk/remix/switch"
import { useLog } from "../../../shared/remix/log"

const settings = [
  { label: "Product updates", name: "updates" },
  { label: "Security alerts", name: "security", defaultChecked: true },
  {
    label: "Weekly digest",
    name: "digest",
    value: "weekly",
    defaultChecked: true,
  },
]

function Setting(handle: Handle<SwitchOptions & { label: string }>) {
  const { label, ...options } = handle.props
  const setting = createSwitch(handle, options)
  return () => (
    <label data-slot="label">
      {label}
      <button mix={setting.mix.root()}>
        <span mix={setting.mix.thumb()} />
      </button>
      <input mix={setting.mix.input()} />
    </label>
  )
}

function Example(handle: Handle) {
  const log = useLog(handle)
  const notifications = createFieldSet(handle)

  return () => (
    <form
      data-slot="stack"
      mix={on("submit", (event) => {
        event.preventDefault()
        const entries = [...new FormData(event.currentTarget)].map(
          ([name, value]) => `${name}=${value}`
        )
        log(
          entries.length
            ? `Submitted ${entries.join("&")}`
            : "Submitted nothing"
        )
      })}
    >
      <fieldset mix={notifications.mix.set()}>
        <legend mix={notifications.mix.legend()}>Email notifications</legend>
        {settings.map((setting) => (
          <Setting key={setting.name} {...setting} />
        ))}
      </fieldset>
      <div data-slot="row">
        <button type="submit" data-variant="solid">
          Save
        </button>
        <button type="reset">Reset</button>
      </div>
    </form>
  )
}

export { Example }
