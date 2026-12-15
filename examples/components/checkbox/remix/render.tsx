import type { Handle } from "remix/component"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { Check, Plus } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const topics = [
  { value: "design", label: "Design", checked: true },
  { value: "engineering", label: "Engineering", checked: false },
  { value: "marketing", label: "Marketing", checked: false },
  { value: "sales", label: "Sales", checked: false },
]

function Topic(handle: Handle<{ topic: (typeof topics)[number] }>) {
  const checkbox = createCheckbox(handle, {
    name: "topics",
    value: handle.props.topic.value,
    defaultChecked: handle.props.topic.checked,
  })
  return () => {
    const { label, value, checked } = handle.props.topic
    checkbox.setOptions({
      name: "topics",
      value,
      defaultChecked: checked,
    })
    const root = checkbox.root()
    return (
      <>
        <button mix={root}>
          <Icon icon={root.state.checked ? Check : Plus} />
          {label}
        </button>
        <checkbox.FormInput />
      </>
    )
  }
}

function Example() {
  return () => (
    <fieldset>
      <legend>Topics you follow</legend>
      <div data-slot="row">
        {topics.map((topic) => (
          <Topic key={topic.value} topic={topic} />
        ))}
      </div>
    </fieldset>
  )
}

export { Example }
