import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { type RemixNode, type Handle } from "@remix-run/component"

const tasks = [
  { label: "Write the release notes", done: false },
  { label: "Update the changelog", done: true },
  { label: "Tag the release", done: false },
]
function CheckboxOption(
  handle: Handle<{
    options: NonNullable<Parameters<typeof createCheckbox>[1]>
    children?: RemixNode
  }>
) {
  const checkbox = createCheckbox(handle, {
    ...handle.props.options,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={checkbox.mix.root()}>
        {checkbox.indicator.present && (
          <span mix={checkbox.mix.indicator()}>{handle.props.children}</span>
        )}
      </button>
      {checkbox.input.present && <input mix={checkbox.mix.input()} />}
    </>
  )
}
function Example(handle: Handle) {
  return () => (
    <div data-slot="stack">
      {tasks.map((task) => (
        <label data-slot="label" key={task.label}>
          <CheckboxOption options={{ defaultChecked: task.done }}>
            <Icon icon={Check} />
          </CheckboxOption>
          {task.label}
        </label>
      ))}
    </div>
  )
}

export { Example }
