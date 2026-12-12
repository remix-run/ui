import { Check } from "lucide"
import { createField } from "@ui-sdk/remix/field"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const topics = [
  { value: "comments", label: "Comments" },
  { value: "mentions", label: "Mentions" },
  { value: "reactions", label: "Reactions" },
  { value: "sign-ins", label: "New sign-ins" },
  { value: "billing", label: "Billing" },
]
function Example(handle: Handle) {
  const field = createField(handle)
  const listbox = createListbox(handle, {
    multiple: true,
    activation: "automatic",
    defaultValue: ["mentions"],
    onChange: () => handle.update(),
  })
  return () => (
    <div mix={field.mix.root()}>
      <label mix={field.mix.label()}>Email me about</label>
      <div mix={[field.mix.control(), listbox.mix.root()]}>
        {topics.map((topic) => (
          <div key={topic.value} mix={listbox.mix.item({ value: topic.value })}>
            {topic.label}
            {listbox.itemIndicator({
              item: listbox.api.internal.keyOf(topic.value),
            }).present ? (
              <span
                mix={listbox.mix.itemIndicator({
                  item: listbox.api.internal.keyOf(topic.value),
                })}
              >
                <Icon icon={Check} />
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <p mix={field.mix.description()}>
        Hold Shift to select a range, or Ctrl or ⌘ to add one.
      </p>
    </div>
  )
}

export { Example }
