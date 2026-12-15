import { Check } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { type RemixNode, type Handle } from "remix/component"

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
  const checkbox = createCheckbox(handle, handle.props.options)
  return () => {
    checkbox.setOptions(handle.props.options)
    return (
      <>
        <button mix={checkbox}>
          <span mix={checkbox.indicator()}>{handle.props.children}</span>
        </button>
        <checkbox.FormInput />
      </>
    )
  }
}
function Example() {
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
