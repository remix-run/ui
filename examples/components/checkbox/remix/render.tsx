import type { Handle } from "@remix-run/component"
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
  const { label, value, checked } = handle.props.topic
  const checkbox = createCheckbox(handle, {
    name: "topics",
    value,
    defaultChecked: checked,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={checkbox.mix.root()}>
        <Icon icon={checkbox.root.checked ? Check : Plus} />
        {label}
      </button>
      {checkbox.input.present && <input mix={checkbox.mix.input()} />}
    </>
  )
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
